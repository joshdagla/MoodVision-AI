function MainContent() {
  return (
    <div className = "min-h-screen bg-slate-950">
        <main className="font-serif text-center pt-18 text-orange-100">
            <h1 className = "text-6xl">About MoodVision-AI</h1>
            <p className = "mt-12 mx-72 text-justify-center text-2xl">MoodVision-AI is a real-time emotion recognition system that combines facial expressions and voice analysis using multimodal deep learning and late fusion. It runs a fine-tuned Ultralytics YOLOv8 model to detect and classify faces into eight emotions (happy, sad, angry, surprised, fearful, disgusted, contemptuous, neutral) while a dedicated 1D CNN extracts emotional cues from your voice — pitch, tempo, energy, and tone. By intelligently merging the two independent predictions, MoodVision-AI delivers significantly higher accuracy and robustness than vision- or audio-only approaches, working reliably across different ages, ethnicities, and environments. Try it yourself right below: allow camera and microphone access, show or speak any emotion, and watch the model understand how you truly feel in seconds.</p>
        </main>
    </div>
  );
}

export default MainContent