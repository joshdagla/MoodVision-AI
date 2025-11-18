import Assessment from "../components/Assessment.tsx"
import Button from "./Button.tsx";

function MainContent() {
  return (
    <div className = "min-h-screen bg-slate-950">
        <main className="text-center pt-18 text-orange-100">
            <h1 className = "font-serif text-6xl">About MoodVision-AI</h1>
            <p className = "font-sans mt-12 mx-100 text-justify-center text-2xl">
              MoodVision-AI is a real-time emotion recognition system that combines facial expressions and voice analysis using multimodal deep learning and late fusion. It runs a fine-tuned Ultralytics YOLOv11n model to detect and classify faces into eight emotions (happy, sad, angry, surprised, fearful, disgusted, contemptuous, neutral) while a dedicated 1D CNN extracts emotional cues from your voice — pitch, energy, and tone. 
              </p>
              <p className="font-sans mt-12 mx-100 text-justify-center text-2xl">
                By intelligently merging the two independent predictions, MoodVision-AI delivers significantly higher accuracy and robustness than vision- or audio-only approaches, working reliably across different ages, ethnicities, and environments. Try it yourself right below: allow camera and microphone access, show or speak any emotion, and watch the model understand how you truly feel in seconds.
              </p>
            <h2 className = "font-serif pt-18 text-6xl">Real-time Assessment</h2>
            <Assessment>
            </Assessment>
            <Button>
            </Button>
            <h3 className = "font-serif pt-18 text-6xl">
                  About Me
                  <div className="font-sans mt-12 mx-112 pb-20 text-justify-center text-2xl">
                    My name is Josh Dagla. I have pursued my bachelor's degree from Symbiosis Institute of Technology. I will be entering my 8th and final semester soon and am actively looking for an internship.
                  </div>
            </h3>
        </main>
    </div>
  );
}

export default MainContent