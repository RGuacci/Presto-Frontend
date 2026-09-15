# Presto Frontend

Frontend web application for a gaming e-commerce platform, developed during the Aulab Hackademy course.

## About the Project

Presto is a responsive gaming product catalog focused on videogames, consoles, accessories, PC components and other gaming products.

The project uses JSON data to dynamically generate the product catalog and provides an interactive filtering system that allows users to filter products by category, maximum price and product name.

The interface also includes a Dark/Light Mode with theme persistence using `localStorage`.

## Features

- Responsive layout
- Dynamic product cards generated from JSON data
- Product filtering by category
- Product filtering by maximum price
- Product search by name
- Combined filters
- Dynamic category generation
- Price sorting
- Dark/Light Mode
- Theme persistence using `localStorage`
- Responsive navigation bar
- Interactive DOM manipulation

## Technologies

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- JSON
- LocalStorage
- Font Awesome
- Google Fonts

## Screenshots

### Home

![Presto Home](screenshots/presto-home.png)

### Product Catalog

![Presto Catalog](screenshots/presto-catalog.png)

### Product Search

![Presto Search](screenshots/presto-search.png)

## Project Structure

```text
presto1_Raffaele_Guacci/
├── public/
│   ├── data/
│   ├── media/
│   └── resources/
│       ├── css/
│       │   └── style.css
│       ├── js/
│       │   ├── annunci.js
│       │   └── main.js
│       └── views/
│           ├── index.html
│           └── annunci.html
└── screenshots/
    ├── presto-home.png
    ├── presto-catalog.png
    └── presto-search.png