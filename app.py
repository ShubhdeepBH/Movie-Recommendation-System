import streamlit as st
import pickle
import pandas as pd
import requests
import time

# @st.cache_data
# def fetch_poster(movie_id):
#     try:
#         url = f"https://api.themoviedb.org/3/movie/{movie_id}?api_key=2f4aad2f3bb4d99f4870b239ebaa87a0&language=en-US"
#         response = requests.get(url, timeout=5)

#         if response.status_code != 200:
#             return "https://via.placeholder.com/500x750?text=No+Image"

#         data = response.json()
#         poster_path = data.get('poster_path')

#         if poster_path:
#             return "https://image.tmdb.org/t/p/w500/" + poster_path
#         else:
#             return "https://via.placeholder.com/500x750?text=No+Image"

#     except requests.exceptions.RequestException:
#         return "https://via.placeholder.com/500x750?text=Error"
@st.cache_data
def fetch_poster(movie_id, movie_title):
    try:
        # ✅ First try using movie_id
        url = f"https://api.themoviedb.org/3/movie/{movie_id}?api_key=2f4aad2f3bb4d99f4870b239ebaa87a0&language=en-US"
        response = requests.get(url, timeout=5)
        data = response.json()

        poster_path = data.get('poster_path')
        if poster_path:
            return "https://image.tmdb.org/t/p/w500/" + poster_path

        # 🔁 Fallback to search if ID fails
        clean_title = movie_title.replace(".", "").replace(",", "")
        url = f"https://api.themoviedb.org/3/search/movie?api_key=2f4aad2f3bb4d99f4870b239ebaa87a0&query={clean_title}"
        response = requests.get(url, timeout=5)
        data = response.json()

        if data.get('results'):
            for movie in data['results']:
                if movie.get('poster_path'):
                    return "https://image.tmdb.org/t/p/w500/" + movie['poster_path']

        return "https://via.placeholder.com/500x750?text=No+Image"

    except:
        return "https://via.placeholder.com/500x750?text=Error"


# def recommend(movie):
#     movie_index = movies[movies['title'] == movie].index[0]
#     distances = similarity[movie_index]
#     movies_list = sorted(list(enumerate (distances)), reverse = True, key = lambda x:x[1])[1:6]
    
#     recommended_movies = []
#     recommended_movies_poster = []
#     for i in movies_list:
#         movie_id = movies.iloc[i[0]].movie_id
#         #fetch poster from api

#         recommended_movies.append(movies.iloc[i[0]].title)
#         recommended_movies_poster.append(fetch_poster(movie_id))
#         time.sleep(0.2)  # prevents rate limiting

#     return recommended_movies, recommended_movies_poster




def recommend(movie):
    movie_index = movies[movies['title'] == movie].index[0]
    distances = similarity[movie_index]
    movies_list = sorted(list(enumerate(distances)), reverse=True, key=lambda x: x[1])[1:6]
    
    recommended_movies = []
    recommended_movies_poster = []

    for i in movies_list:
        movie_id = movies.iloc[i[0]].movie_id
        movie_title = movies.iloc[i[0]].title

        recommended_movies.append(movie_title)
        recommended_movies_poster.append(fetch_poster(movie_id, movie_title))

    return recommended_movies, recommended_movies_poster





movies_dict = pickle.load(open('movies_dict.pkl','rb'))
movies = pd.DataFrame(movies_dict)


similarity = pickle.load(open('similarity.pkl','rb'))


st.title('Movie Recommender System')


selected_movie_name = st.selectbox(
    'Select a movie:',
    movies['title'].values)

if st.button('Recommend'):
    names,posters = recommend(selected_movie_name)
    
    col1, col2, col3, col4, col5 = st.columns(5)
    with col1:
        st.image(posters[0])
        st.caption(names[0])

    with col2:
        st.image(posters[1])
        st.caption(names[1])

    with col3:
        st.image(posters[2])
        st.caption(names[2])

    with col4:
        st.image(posters[3])
        st.caption(names[3])

    with col5:
        st.image(posters[4])
        st.caption(names[4])