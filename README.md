# Bangalore Home Price Estimator

A machine learning web application that predicts house prices in Bangalore based on location, total square feet, BHK, and number of bathrooms.

## Features

- Predicts estimated property price in lakhs
- Flask backend API
- HTML, CSS, JavaScript frontend
- Location dropdown loaded dynamically from the backend
- Trained scikit-learn regression model
- Jupyter notebook included for model development

## Tech Stack

- Python
- Flask
- NumPy
- scikit-learn
- HTML
- CSS
- JavaScript
- jQuery

## Project Structure

```text
House_Price_Estimator/
├── client/
│   ├── app.html
│   ├── app.css
│   └── app.js
├── model/
│   ├── house_price_model.ipynb
│   ├── banglore_home_prices_model.pickle
│   └── columns.json
├── server/
│   ├── artifacts/
│   │   ├── banglore_home_prices_model.pickle
│   │   └── columns.json
│   ├── server.py
│   └── util.py
├── requirements.txt
├── .gitignore
└── README.md
```

## How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/your-username/house-price-estimator.git
cd house-price-estimator
```

### 2. Create and activate a virtual environment

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Mac/Linux:

```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the Flask backend

```bash
cd server
python server.py
```

The backend will run at:

```text
http://127.0.0.1:5000
```

### 5. Open the frontend

Open this file in your browser:

```text
client/app.html
```

## API Endpoints

### Get location names

```http
GET /get_location_names
```

Returns all available Bangalore locations.

### Predict house price

```http
POST /predict_home_price
```

Form data:

```text
total_sqft=1000
location=1st phase jp nagar
bhk=2
bath=2
```

Returns:

```json
{
  "estimated_price": 83.5
}
```

## Model

The model predicts Bangalore home prices using:

- Total square feet
- Number of bathrooms
- Number of BHK
- Location encoded as one-hot features

The trained model and column metadata are stored in `server/artifacts/`.

## Author

Hariom Kale
