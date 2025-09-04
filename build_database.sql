-- drop tables if they already exist
DROP TABLE nyt_books;
-- DROP DATABASE book_rec;

-- create database
-- CREATE DATABASE book_rec;
-- \c book_rec

-- create table for initial api call
CREATE TABLE nyt_books (
    isbn NUMERIC UNIQUE NOT NULL,
    author TEXT,
    book_image TEXT,
    description TEXT,
    list TEXT,
    publisher TEXT,
    title TEXT
);
