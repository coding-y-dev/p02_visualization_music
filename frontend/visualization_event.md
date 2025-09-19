# Visualization Events Documentation

This document describes the events and corresponding data structures emitted by the FeatureProcessor component for music visualization purposes.

## Event: Visualization Update

Emitted at each frame (60 FPS) when the music is playing, providing the current feature data for visualization.

### Event Frequency
- 60 times per second (based on the FPS of the feature data)
- Only emitted when playback is active

### Event Data Structure

```typescript
interface VisualizationEvent {
  time: number;
  spectralCentroid: number;
  spectralRolloff: number;
  spectralBandwidth: number;
  zeroCrossingRate: number;
  rms: number;
  mfccs: number[];
}
```

### Data Fields

#### time
- **Type**: `number`
- **Unit**: seconds
- **Description**: Current playback time in seconds
- **Usage**: Synchronize visual elements with music playback position

#### spectralCentroid
- **Type**: `number`
- **Unit**: Hz (Hertz)
- **Description**: The "center of mass" of the spectrum, indicating where the "center" of the frequencies is located
- **Usage**:
  - Control vertical position of visual elements
  - Adjust color temperature (warmer for higher centroids)
  - Determine the brightness of the sound representation

#### spectralRolloff
- **Type**: `number`
- **Unit**: Hz (Hertz)
- **Description**: Frequency below which a certain percentage (usually 85% or 95%) of the total spectral energy is contained
- **Usage**:
  - Indicate the frequency distribution
  - Control the width or spread of visual elements
  - Represent the "fullness" of sound

#### spectralBandwidth
- **Type**: `number`
- **Unit**: Hz (Hertz)
- **Description**: Measure of the width of the frequency band, indicating the spread of the spectrum around its centroid
- **Usage**:
  - Represent the "spread" or "richness" of sound
  - Control the thickness of visual elements
  - Affect the complexity of visual patterns

#### zeroCrossingRate
- **Type**: `number`
- **Unit**: crossings per time unit (normalized)
- **Description**: Rate at which the signal changes from positive to negative or back
- **Usage**:
  - Indicate noisiness or percussiveness of sound
  - Control the "spikiness" of visual elements
  - Represent rhythmic intensity

#### rms
- **Type**: `number`
- **Unit**: Amplitude (normalized)
- **Description**: Root Mean Square - measure of the magnitude of a varying signal, representing the energy or loudness
- **Usage**:
  - Control overall size or scale of visual elements
  - Adjust brightness or opacity of visuals
  - Represent volume/loudness

#### mfccs
- **Type**: `number[]` (array of numbers)
- **Unit**: Dimensionless
- **Description**: Mel-Frequency Cepstral Coefficients - coefficients that represent the short-term power spectrum of a sound
- **Usage**:
  - Create complex visual patterns
  - Control multiple visual parameters simultaneously
  - Generate unique "fingerprints" for audio segments
  - Each element in the array represents a different coefficient

## Usage Example

```typescript
import { FeatureProcessor } from './src/components/FeatureProcessor';

const processor = new FeatureProcessor();

// Load the feature data
await processor.loadFeatures();

// Subscribe to visualization events
processor.subscribe((event) => {
  // Use the event data to update visualization
  updateVisualization(event);
});

// Start playback
processor.play();

// Functions that would be implemented by the visualization
function updateVisualization(event) {
  // Example usage of event data:
  const { 
    time, 
    spectralCentroid, 
    spectralRolloff, 
    spectralBandwidth, 
    zeroCrossingRate, 
    rms, 
    mfccs 
  } = event;
  
  // Update visual elements based on the data
  // For example:
  // - Change background color based on spectralCentroid
  // - Adjust visual element size based on rms
  // - Modify pattern complexity based on spectralBandwidth
  // - Create rhythmic pulses based on zeroCrossingRate
  // - Use mfccs to control multiple visual parameters
}
```

## Notes

1. All feature values are emitted at 60 FPS, matching the analysis rate of the source data
2. Values are raw feature values without normalization - visualizations should implement appropriate scaling for their specific needs
3. The mfccs array contains multiple coefficients that can be used independently or in combination
4. Time values are in seconds and can be used to synchronize with other time-based visual elements