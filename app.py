from flask import Flask, request, jsonify, render_template
import pandas as pd

app = Flask(__name__)

# Load your music dataset
df = pd.read_csv('tracks.csv')

# Mood mapping
mood_map = {
    'Happy': {'valence': 0.7, 'energy': 0.6},
    'Sad': {'valence': 0.2, 'energy': 0.3},
    'Angry': {'valence': 0.3, 'energy': 0.8},
    'Relaxed': {'valence': 0.6, 'energy': 0.2},
    'Excited': {'valence': 0.8, 'energy': 0.9}
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json()
    mood = data.get('mood')

    if mood not in mood_map:
        return jsonify({'error': 'Invalid mood'}), 400

    target = mood_map[mood]
    df['distance'] = ((df['valence'] - target['valence'])**2 + (df['energy'] - target['energy'])**2)**0.5
    top_tracks = df.sort_values('distance').head(10)

    # Fixed 'artist' to 'artists'
    results = top_tracks[['name', 'artists', 'valence', 'energy']].to_dict(orient='records')
    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True)
