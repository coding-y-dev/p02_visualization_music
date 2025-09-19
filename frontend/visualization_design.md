# Music Visualization Design

This document outlines the various data features that can be used for music visualization and their calculation methods, based on the provided example data.

## Available Features

### 1. Spectral Centroids
- **Description**: Represents the "center of mass" of the spectrum, indicating where the "center" of the frequencies is located.
- **Data Type**: Array of numerical values
- **Unit**: Hz (Hertz)
- **Visualization Applications**:
  - Determine the brightness of the sound
  - Control vertical position of visual elements
  - Adjust color temperature (warmer for higher centroids)
- **Typical Range**: 0Hz to Nyquist frequency (half of sampling rate)
- **Example Values**: 6853.45Hz, 6948.14Hz, 6934.71Hz...

### 2. Spectral Rolloff
- **Description**: Frequency below which a certain percentage (usually 85% or 95%) of the total spectral energy is contained.
- **Data Type**: Array of numerical values
- **Unit**: Hz (Hertz)
- **Visualization Applications**:
  - Indicate the frequency distribution
  - Control the width or spread of visual elements
  - Represent the "fullness" of sound
- **Typical Range**: 0Hz to Nyquist frequency
- **Example Values**: 9613.08Hz, 9973.57Hz, 10033.65Hz...

### 3. Spectral Bandwidth
- **Description**: Measure of the width of the frequency band, indicating the spread of the spectrum around its centroid.
- **Data Type**: Array of numerical values
- **Unit**: Hz (Hertz)
- **Visualization Applications**:
  - Represent the "spread" or "richness" of sound
  - Control the thickness of visual elements
  - Affect the complexity of visual patterns
- **Typical Range**: 0Hz to Nyquist frequency
- **Example Values**: 3050.28Hz, 3280.99Hz, 3213.70Hz...

### 4. Zero Crossing Rate
- **Description**: Rate at which the signal changes from positive to negative or back.
- **Data Type**: Array of numerical values
- **Unit**: crossings per time unit (often normalized)
- **Visualization Applications**:
  - Indicate noisiness or percussiveness of sound
  - Control the "spikiness" of visual elements
  - Represent rhythmic intensity
- **Typical Range**: 0.0 to 1.0
- **Example Values**: 0.3787, 0.6757, 0.7302...

### 5. RMS (Root Mean Square)
- **Description**: Measure of the magnitude of a varying signal, representing the energy or loudness.
- **Data Type**: Array of numerical values
- **Unit**: Amplitude (normalized)
- **Visualization Applications**:
  - Control overall size or scale of visual elements
  - Adjust brightness or opacity of visuals
  - Represent volume/loudness
- **Typical Range**: 0.0 to 1.0
- **Example Values**: 3.00e-06, 4.23e-06, 4.56e-06...

### 6. MFCCs (Mel-Frequency Cepstral Coefficients)
- **Description**: Coefficients that represent the short-term power spectrum of a sound, based on a linear cosine transform of a log power spectrum on a nonlinear Mel scale.
- **Data Type**: 2D array (array of arrays) - multiple coefficients over time
- **Unit**: Dimensionless
- **Visualization Applications**:
  - Create complex visual patterns
  - Control multiple visual parameters simultaneously
  - Generate unique "fingerprints" for audio segments
- **Typical Range**: Varies by coefficient index
- **Example Values**: Multiple arrays with values like -714.46, 0.0, -714.39...

## Overall Track Information

### Duration
- **Description**: Total length of the audio track
- **Value**: 187.92 seconds

### FPS (Frames Per Second)
- **Description**: Number of feature data points per second
- **Value**: 60 fps

### Frames
- **Description**: Total number of data points in feature arrays
- **Value**: 11275 frames

### Tempo
- **Description**: Beats per minute (BPM) of the track
- **Value**: 89.10 BPM

## Visualization Mapping Strategies

### Time-based Visualizations
Using the frame count and FPS, we can map visual elements to the progression of the song:
- Total frames: 11275
- FPS: 60
- Duration: 187.92 seconds
- Current time position: `frame_index / fps`

### Multi-dimensional Visualizations
Combining multiple features for complex visual representations:
1. **Spectral Centroids** + **RMS**:
   - Centroids control vertical position or color
   - RMS controls size or brightness

2. **MFCCs** as multi-channel controller:
   - Each coefficient array controls a different visual parameter
   - MFCC[0] could control base hue
   - MFCC[1] could control saturation
   - MFCC[2] could control brightness
   - And so on...

### Rhythmic Visualizations
Using Zero Crossing Rate and Tempo:
- High zero crossing rate = more "spiky" or "noisy" visuals
- Tempo guides the pulse or animation speed of rhythmic elements

### Energy-based Visualizations
Using RMS and Spectral Bandwidth:
- RMS controls overall intensity of visuals
- Spectral Bandwidth controls the "spread" or "fullness" of visual elements

## Implementation Considerations

1. **Normalization**: Most features will need to be normalized to a 0-1 range for consistent visual mapping
2. **Smoothing**: Raw feature data may need smoothing to avoid jittery visualizations
3. **Interpolation**: For smooth animations, interpolation between data points may be needed
4. **Performance**: With 60 FPS data, efficient rendering is important for real-time visualization