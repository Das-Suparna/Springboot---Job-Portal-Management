import warnings
import pandas as pd
import torch
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
from transformers import BertTokenizer, BertModel
import lightgbm as lgb  # Import LightGBM

# Suppress specific warnings
warnings.filterwarnings("ignore", category=UserWarning, message=".*beta.*")
warnings.filterwarnings("ignore", category=UserWarning, message=".*gamma.*")
warnings.filterwarnings("ignore", category=FutureWarning)

# Set random seeds for reproducibility
seed = 42
torch.manual_seed(seed)

# Load dataset from CSV
#csv_file_path = 'D:\\student-gradevalpro\\questions.csv'  
csv_file_path = 'D:\\student-gradevalpro\\q1.csv'  
df = pd.read_csv(csv_file_path)

# Display the first few rows to verify
print("Dataset Preview:")
print(df.head())

# Encode labels
df['label'] = pd.factorize(df['category'])[0]

# Split data into features and labels
X = df['text'].tolist()
y = df['label'].tolist()

# Split into training and testing sets without stratify
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=seed  # Removed stratify=y
)

# Load BERT tokenizer and model
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
bert_model = BertModel.from_pretrained('bert-base-uncased')

# Function to get BERT embeddings
def get_bert_embeddings(text_list):
    inputs = tokenizer(
        text_list, 
        return_tensors='pt', 
        padding=True, 
        truncation=True, 
        max_length=128
    )
    
    with torch.no_grad():
        outputs = bert_model(**inputs)
    
    # Return the embeddings (we use the [CLS] token embedding from BERT)
    return outputs.last_hidden_state[:, 0, :].numpy()

# Get BERT embeddings for train and test sets
print("Extracting BERT embeddings for train and test sets...")
train_embeddings = get_bert_embeddings(X_train)
test_embeddings = get_bert_embeddings(X_test)

# Convert labels to numpy arrays
y_train = pd.Series(y_train).values
y_test = pd.Series(y_test).values

# Prepare LightGBM dataset
train_data = lgb.Dataset(train_embeddings, label=y_train)
test_data = lgb.Dataset(test_embeddings, label=y_test)

# Set parameters for LightGBM
params = {
    'objective': 'multiclass',
    'num_class': len(df['category'].unique()),
    'metric': 'multi_logloss',
    'seed': seed,
    'learning_rate': 0.05,
    'num_leaves': 31,
    'boosting_type': 'gbdt',
}

# Train the LightGBM model
print("Training LightGBM model...")
lgb_model = lgb.train(params, train_data, valid_sets=[test_data], num_boost_round=100)

# Make predictions on the test set
print("Making predictions on the test set...")
y_pred = lgb_model.predict(test_embeddings)
y_pred = y_pred.argmax(axis=1)  # Get the class with the highest probability

# Calculate accuracy
accuracy = accuracy_score(y_test, y_pred)
print("Accuracy:", accuracy)

# Define categories for later classification use
categories = df['category'].unique().tolist()

# Function to classify text using BERT for embeddings and LightGBM for classification
def classify_text(text):
    print(f"Input text: {text}")  # Debug: Print input
    
    # Extract BERT embeddings for the input text
    embedding = get_bert_embeddings([text])
    
    # Predict the class probabilities using the LightGBM model
    probabilities = lgb_model.predict(embedding)[0]
    print(f"Raw probabilities: {probabilities}")  # Debug: Print raw probabilities
    
    predicted_class = probabilities.argmax()
    print(f"Predicted class index: {predicted_class}")  # Debug: Print predicted class index
    
    # Print confidence of prediction
    confidence = probabilities[predicted_class]
    print(f"Confidence: {confidence}")
    print (categories[predicted_class])
    return categories[predicted_class]
# Example usage:
#inyour = input("Enter questions: ")
result = classify_text("2+2")
print("Predicted Category:", result)


