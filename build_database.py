# Build a database with the top New York Times bestsellers
# author: Catherine Roe

import requests
import json
import time
import psycopg2

# this key has to be up to date for the API calls to work
api_key = 'iXuGcj35hFKwvLFlKxyxdOCpuFPTbtMD'
# lists to check on nyt
lists = ['combined-print-and-e-book-fiction', 'combined-print-and-e-book-nonfiction']

# we are getting the combined nonfiction and fiction lists only to reduce results

def build_database():
    print("Retrieving Bestselling Books")
    conn = psycopg2.connect(
        host = 'localhost',
        dbname = 'For_Practice',
        user = 'postgres',
        password = '[Password]',
        port = 5432
    )
    cur = conn.cursor()
    cur.execute('[SQL queries]')

    for cur_list in lists:
        url = f'https://api.nytimes.com/svc/books/v3/lists/current/{cur_list}.json?api-key={api_key}'
        print(url)
        query = requests.get(url)
        data = query.json()
        print(data)

    conn.commit()
    cur.close()
    conn.close()
    print('Database connection closed.')


if __name__ == "__main__":
    build_database()