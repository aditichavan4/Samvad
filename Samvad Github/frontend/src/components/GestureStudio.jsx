
import {
  Activity, Check, Clock, HeartPulse, Camera, Hand,
} from 'lucide-react'

export default function GestureStudio() {
  return (
    <div className="page-content">
      <div className="eyebrow">
        <Activity size={15} />
        PERSONALIZED GESTURES
      </div>

      <h2 className="simple-heading">
        Your gestures. Your language.
      </h2>

      <p className="welcome-description">
        A future space for teaching SAMVAD gestures
        that are meaningful to each communicator.
      </p>

      <section className="gesture-feature">
        <div className="gesture-illustration">
          <Hand size={54} strokeWidth={1.5} />
        </div>

        <div className="eyebrow">
          PLANNED FOR A FUTURE MILESTONE
        </div>

        <h3>Giving gestures a voice.</h3>

        <p>
          The gesture studio will eventually support personal gesture
          examples, camera-based recognition and gesture-to-text
          communication. Recognition will need to be trained and
          evaluated with suitable datasets before it is treated as reliable.
        </p>

        <div className="gesture-steps">
          <span>
            <Check size={15} />
            Personal gesture vocabulary
          </span>
          <span>
            <Camera size={15} />
            Camera-based capture
          </span>
          <span>
            <Clock size={15} />
            Recognition testing
          </span>
          <span>
            <HeartPulse size={15} />
            Individual learning profiles
          </span>
        </div>

        <span className="development-label">
          IN DEVELOPMENT
        </span>
      </section>
    </div>
  )
}
