import { useRef, useState, type FC } from 'react'
import { Play } from 'lucide-react'
import video from '../Videos/un-dia-en-la-pelu.mp4'
import poster from '../Videos/un-dia-en-la-pelu.webp'
import './VideoSalon.css'

// Video «Un día en la pelu» (con música, ~10 MB). No arranca solo y no se descarga
// hasta que se toca play: preload="none" es solo una sugerencia (WebKit lo ignoraba y
// bajaba varios MB al cargar), así que el src se asigna recién con el toque. Se hace
// dentro del mismo handler del clic para que iOS lo cuente como gesto y suene.
// El botón grande es para que en celular se entienda que es un video; una vez que
// arranca, desaparece y quedan los controles nativos.
const VideoSalon: FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [empezo, setEmpezo] = useState(false)

    const reproducir = () => {
        const v = videoRef.current
        if (!v) return
        if (!v.getAttribute('src')) v.src = video
        v.controls = true
        setEmpezo(true)
        v.play().catch(() => {})
    }

    return (
        <div className="historia-seccion video-salon">
            <h2 className="historia-titulo"><span className="punto-dorado">•</span>UN DÍA EN EL SALÓN <span className="punto-dorado">•</span></h2>
            <div className="video-salon__marco">
                <video
                    ref={videoRef}
                    className="video-salon__video"
                    poster={poster}
                    controls={empezo}
                    preload="none"
                    playsInline
                    aria-label="Video: un día en el salón de Nicolás Sanetti"
                />
                {!empezo && (
                    <button type="button" className="video-salon__play" onClick={reproducir} aria-label="Reproducir el video «Un día en el salón»">
                        <span className="video-salon__circulo">
                            <Play size={32} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                        </span>
                    </button>
                )}
            </div>
        </div>
    )
}

export default VideoSalon
