# Music Visualization Feature Extractor

This tool extracts audio features from MP3 or WAV files for music visualization purposes.

## Features

- Extracts audio features at 60 FPS (configurable)
- Generates full feature data file (.feature.json)
- Generates minimal example data file (.feature.example.json)
- Supports both MP3 and WAV audio formats

## Installation

1. Install the required dependencies:
```
pip install -r requirements.txt
```

## Usage

Run the main script with the path to an audio file:

```
python main.py path/to/audio_file.mp3
```

or

```
python main.py path/to/audio_file.wav
```

## Output

The script generates two files in the same directory as the input audio file:

1. `[audio_file_name].feature.json` - Full feature data for visualization
2. `[audio_file_name].feature.example.json` - Minimal example data (first 100 frames)

## Extracted Features

- Spectral Centroids (brightness)
- Spectral Rolloff
- Spectral Bandwidth
- Zero Crossing Rate
- RMS Energy
- MFCCs (Mel-frequency cepstral coefficients)

## Customization

You can modify the FPS in the [feature_extractor.py](feature_extractor.py) file by changing the `fps` parameter in the constructor.