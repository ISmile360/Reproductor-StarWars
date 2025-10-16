import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Image, 
  Dimensions,
  ScrollView,
  Animated,
  Easing,
  Modal,
  TouchableWithoutFeedback,
  TextInput,
  Alert
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Audio, Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Tus imports de imágenes, audios y videos...
import Img1 from "./assets/Img1.jpg";
import Img2 from "./assets/Img2.jpg";
import Img3 from "./assets/Img3.jpg";
import Img4 from "./assets/Img4.jpg";
import Img5 from "./assets/Img5.jpg";

import Cancion1 from "./assets/Audio/Cancion1.mp3";
import Cancion2 from "./assets/Audio/Cancion2.mp3";
import Cancion3 from "./assets/Audio/Cancion3.mp3";
import Cancion4 from "./assets/Audio/Cancion4.mp3";
import Cancion5 from "./assets/Audio/Cancion5.mp3";

// Importa tus videos aquí
import Video1 from "./assets/Video/Video1.mp4";
import Video2 from "./assets/Video/Video2.mp4";
import Video3 from "./assets/Video/Video3.mp4";
import Video4 from "./assets/Video/Video4.mp4";
import Video5 from "./assets/Video/Video5.mp4";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const App = () => {
  const [imagenActual, setImagenActual] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackStatus, setPlaybackStatus] = useState(null);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isLoop, setIsLoop] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoStatus, setVideoStatus] = useState(null);
  
  // NUEVOS ESTADOS PARA AGREGAR CANCIONES
  const [showAddForm, setShowAddForm] = useState(false);
  const [urlAudio, setUrlAudio] = useState('');
  const [urlImagen, setUrlImagen] = useState('');
  const [urlVideo, setUrlVideo] = useState('');
  const [titulo, setTitulo] = useState('');
  const [artista, setArtista] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [era, setEra] = useState('ERA DE LA REPÚBLICA');

  const soundRef = useRef(null);
  const videoRef = useRef(null);
  const scrollViewRef = useRef(null);
  const isChangingTrack = useRef(false);
  
  // ANIMACIONES EXISTENTES
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim2 = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const starTwinkleAnim = useRef(new Animated.Value(0)).current;
  const nebulaAnim = useRef(new Animated.Value(0)).current;

  // NUEVAS ANIMACIONES ESPECTACULARES
  const hologramAnim = useRef(new Animated.Value(0)).current;
  const forceFieldAnim = useRef(new Animated.Value(0)).current;
  const textGlitchAnim = useRef(new Animated.Value(0)).current;
  const saberGlowAnim = useRef(new Animated.Value(0)).current;
  const particleExplosionAnim = useRef(new Animated.Value(0)).current;
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const titleSlideAnim = useRef(new Animated.Value(-100)).current;
  const buttonPressAnim = useRef(new Animated.Value(1)).current;
  const imageTiltAnim = useRef(new Animated.Value(0)).current;
  const rippleAnim = useRef(new Animated.Value(0)).current;
  const shuffleAnim = useRef(new Animated.Value(0)).current;
  const loopAnim = useRef(new Animated.Value(0)).current;
  const videoScaleAnim = useRef(new Animated.Value(0.8)).current;

  // CANCIONES ORIGINALES + NUEVAS DESDE URL
  const [imagenes, setImagenes] = useState([
    {
      imagen: Img1,
      video: Video1,
      titulo: "EL ELEGIDO DE LA PROFECÍA",
      descripcion: "Un niño esclavo en Tatooine destinado a traer equilibrio a la Fuerza",
      era: "ERA DE LA REPÚBLICA",
      colorFondo: "#0A0A1E",
      colorTexto: "#FFE81F",
      colorAcento: "#FFE81F",
      colorSecundario: "#4A90E2",
      cancion: Cancion1
    },
    {
      imagen: Img2,
      video: Video2,
      titulo: "EL APRENDIZ JEDI",
      descripcion: "Entrenando bajo la tutela del Maestro Obi-Wan Kenobi",
      era: "ERA DE LA REPÚBLICA",
      colorFondo: "#1A1A2E",
      colorTexto: "#4A90E2", 
      colorAcento: "#4A90E2",
      colorSecundario: "#00D4AA",
      cancion: Cancion2
    },
    {
      imagen: Img3,
      video: Video3,
      titulo: "HÉROE DE LAS GUERRAS CLON",
      descripcion: "Caballero Jedi y General en el Gran Ejército de la República",
      era: "GUERRAS CLON",
      colorFondo: "#16213E",
      colorTexto: "#00D4AA",
      colorAcento: "#00D4AA",
      colorSecundario: "#FF6B6B",
      cancion: Cancion3
    },
    {
      imagen: Img4,
      video: Video4,
      titulo: "LA SOMBRA DEL LADO OSCURO",
      descripcion: "La tentación del poder y la caída hacia el lado oscuro",
      era: "CAÍDA DE LA REPÚBLICA",
      colorFondo: "#2D1B2E",
      colorTexto: "#FF6B6B",
      colorAcento: "#FF6B6B",
      colorSecundario: "#FFE81F",
      cancion: Cancion4
    },
    {
      imagen: Img5,
      video: Video5,
      titulo: "DARTH VADER",
      descripcion: "La transformación definitiva en el Lord Sith del Imperio",
      era: "ERA IMPERIAL",
      colorFondo: "#000000",
      colorTexto: "#FF2A2A",
      colorAcento: "#FF2A2A",
      colorSecundario: "#4A90E2",
      cancion: Cancion5
    }
  ]);

  // FUNCIÓN PARA AGREGAR CANCIONES DESDE URL CON VALIDACIÓN
  const agregarCancion = () => {
    if (!urlAudio.trim()) {
      Alert.alert('Error', 'La URL del audio es obligatoria');
      return;
    }
    if (!urlImagen.trim()) {
      Alert.alert('Error', 'La URL de la imagen es obligatoria');
      return;
    }
    if (!titulo.trim()) {
      Alert.alert('Error', 'El título de la canción es obligatorio');
      return;
    }

    const nuevaCancion = {
      imagen: { uri: urlImagen },
      video: urlVideo ? { uri: urlVideo } : Video1,
      titulo: titulo,
      artista: artista || "Artista Desconocido",
      descripcion: descripcion || "Canción agregada desde URL",
      era: era,
      colorFondo: "#0A0A1E",
      colorTexto: "#FFE81F",
      colorAcento: "#FFE81F",
      colorSecundario: "#4A90E2",
      cancion: { uri: urlAudio }
    };

    setImagenes([...imagenes, nuevaCancion]);
    
    // Limpiar campos
    setUrlAudio('');
    setUrlImagen('');
    setUrlVideo('');
    setTitulo('');
    setArtista('');
    setDescripcion('');
    setEra('ERA DE LA REPÚBLICA');
    
    setShowAddForm(false);
    Alert.alert('Éxito', 'Canción agregada correctamente');
  };

  const toggleAddForm = () => {
    setShowAddForm(!showAddForm);
  };

  // FUNCIÓN PARA MOSTRAR/OCULTAR VIDEO
  const toggleVideo = async () => {
    if (showVideo) {
      setShowVideo(false);
      if (videoRef.current) {
        await videoRef.current.pauseAsync();
        await videoRef.current.setPositionAsync(0);
      }
    } else {
      setShowVideo(true);
      if (videoRef.current && isPlaying) {
        await videoRef.current.playAsync();
      }
    }
  };

  // FUNCIÓN PARA OBTENER SIGUIENTE CANCIÓN EN MODO ALEATORIO
  const getNextRandomTrack = () => {
    if (imagenes.length <= 1) return 0;
    
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * imagenes.length);
    } while (nextIndex === imagenActual && imagenes.length > 1);
    
    return nextIndex;
  };

  // FUNCIÓN PARA OBTENER SIGUIENTE CANCIÓN (NORMAL O ALEATORIO)
  const getNextTrack = () => {
    if (isShuffle) {
      return getNextRandomTrack();
    } else {
      return (imagenActual + 1) % imagenes.length;
    }
  };

  // INICIALIZAR TODAS LAS ANIMACIONES
  useEffect(() => {
    // Animaciones existentes
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.timing(rotateAnim2, {
        toValue: 1,
        duration: 40000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(starTwinkleAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(starTwinkleAnim, {
          toValue: 0.3,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(nebulaAnim, {
          toValue: 1,
          duration: 8000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(nebulaAnim, {
          toValue: 0,
          duration: 8000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ])
    ).start();

    // NUEVAS ANIMACIONES CONTINUAS
    Animated.loop(
      Animated.sequence([
        Animated.timing(hologramAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(hologramAnim, {
          toValue: 0,
          duration: 3000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ])
    ).start();

    Animated.loop(
      Animated.timing(forceFieldAnim, {
        toValue: 1,
        duration: 6000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(textGlitchAnim, {
          toValue: 1,
          duration: 5000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.delay(2000)
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(saberGlowAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(saberGlowAnim, {
          toValue: 0.3,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.delay(3000)
      ])
    ).start();

  }, []);

  // ANIMACIONES PARA BOTONES DE SHUFFLE Y LOOP
  useEffect(() => {
    if (isShuffle) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shuffleAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(shuffleAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      shuffleAnim.setValue(0);
    }

    if (isLoop) {
      Animated.loop(
        Animated.timing(loopAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      loopAnim.setValue(0);
    }
  }, [isShuffle, isLoop]);

  // ANIMACIONES AL CAMBIAR DE IMAGEN
  useEffect(() => {
    // Resetear animaciones
    fadeAnim.setValue(0);
    slideAnim.setValue(50);
    titleSlideAnim.setValue(-100);
    particleExplosionAnim.setValue(0);
    imageTiltAnim.setValue(0);
    rippleAnim.setValue(0);

    // Secuencia de animaciones al cambiar
    Animated.sequence([
      Animated.timing(particleExplosionAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(titleSlideAnim, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.spring(imageTiltAnim, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        })
      ]),
      Animated.timing(rippleAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();

  }, [imagenActual]);

  // ANIMACIÓN AL ABRIR/CERRAR VIDEO
  useEffect(() => {
    if (showVideo) {
      Animated.spring(videoScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    } else {
      videoScaleAnim.setValue(0.8);
    }
  }, [showVideo]);

  // INTERPOLACIONES DE ANIMACIONES
  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const rotateInterpolate2 = rotateAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });

  const pulseInterpolate = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1],
  });

  const starOpacity = starTwinkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  const nebulaScale = nebulaAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  // NUEVAS INTERPOLACIONES
  const hologramOpacity = hologramAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.1, 0.3, 0.1],
  });

  const forceFieldRotation = forceFieldAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  const saberGlowScale = saberGlowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.5],
  });

  const scanLinePosition = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, screenHeight + 100],
  });

  const particleScale = particleExplosionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 3],
  });

  const particleOpacity = particleExplosionAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.8, 0],
  });

  const imageTilt = imageTiltAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '5deg'],
  });

  const rippleScale = rippleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1.2],
  });

  const buttonScale = buttonPressAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.9, 1],
  });

  const shuffleRotation = shuffleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const loopRotation = loopAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // FUNCIONES DE ANIMACIÓN PARA BOTONES
  const animateButtonPress = () => {
    Animated.sequence([
      Animated.timing(buttonPressAnim, {
        toValue: 0.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonPressAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      })
    ]).start();
  };

  // FUNCIONES DE MÚSICA Y VIDEO
  const limpiarAudio = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      } catch (error) {
        console.log('Error al limpiar audio:', error);
      }
    }
  };

  const limpiarVideo = async () => {
    if (videoRef.current) {
      try {
        await videoRef.current.stopAsync();
        await videoRef.current.unloadAsync();
      } catch (error) {
        console.log('Error al limpiar video:', error);
      }
    }
  };

  const cargarYReproducirMusica = async (cancion, shouldPlay = true) => {
    try {
      isChangingTrack.current = true;
      
      await limpiarAudio();
      if (showVideo) {
        await limpiarVideo();
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      const { sound } = await Audio.Sound.createAsync(
        cancion,
        { 
          shouldPlay: shouldPlay && isPlaying,
          isLooping: isLoop
        },
        onPlaybackStatusUpdate
      );
      
      soundRef.current = sound;
      setIsPlaying(shouldPlay && isPlaying);
      
    } catch (error) {
      console.log('Error al cargar la música:', error);
      Alert.alert('Error', 'No se pudo cargar la canción. Verifica la URL.');
    } finally {
      isChangingTrack.current = false;
    }
  };

  const onPlaybackStatusUpdate = (status) => {
    if (!isChangingTrack.current && !isSeeking) {
      setPlaybackStatus(status);
      
      if (status.isLoaded && !status.isBuffering && status.durationMillis) {
        const progress = status.positionMillis / status.durationMillis;
        
        if (!isSeeking) {
          setSliderValue(progress);
        }

        if (status.didJustFinish && !isLoop) {
          siguienteImagen();
        }
      }
    }
  };

  const onVideoStatusUpdate = (status) => {
    setVideoStatus(status);
  };

  const handleSliderValueChange = (value) => {
    setSliderValue(value);
  };

  const handleSliderSlidingComplete = async (value) => {
    if (soundRef.current && playbackStatus?.isLoaded && playbackStatus.durationMillis) {
      try {
        setIsSeeking(true);
        const newPosition = value * playbackStatus.durationMillis;
        
        await soundRef.current.setPositionAsync(Math.floor(newPosition));
        
        if (showVideo && videoRef.current && videoStatus?.isLoaded) {
          await videoRef.current.setPositionAsync(Math.floor(newPosition));
        }
        
        setPlaybackStatus(prev => ({
          ...prev,
          positionMillis: newPosition
        }));
        
      } catch (error) {
        console.log('Error al hacer seek:', error);
      } finally {
        setIsSeeking(false);
      }
    }
  };

  const pausarMusica = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
        
        if (showVideo && videoRef.current) {
          await videoRef.current.pauseAsync();
        }
      } catch (error) {
        console.log('Error al pausar:', error);
      }
    }
  };

  const reanudarMusica = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.playAsync();
        setIsPlaying(true);
        
        if (showVideo && videoRef.current) {
          await videoRef.current.playAsync();
        }
      } catch (error) {
        console.log('Error al reanudar:', error);
      }
    }
  };

  const formatTime = (millis) => {
    if (!millis || millis < 0) return '0:00';
    const minutes = Math.floor(millis / 60000);
    const seconds = Math.floor((millis % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    const cambiarCancion = async () => {
      if (isPlaying) {
        await cargarYReproducirMusica(imagenes[imagenActual].cancion, true);
      } else {
        await cargarYReproducirMusica(imagenes[imagenActual].cancion, false);
      }
      
      if (showVideo) {
        setShowVideo(false);
      }
    };

    cambiarCancion();
  }, [imagenActual]);

  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.setIsLoopingAsync(isLoop);
    }
  }, [isLoop]);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: imagenActual * 160,
        animated: true
      });
    }
  }, [imagenActual]);

  const siguienteImagen = async () => {
    animateButtonPress();
    if (isPlaying && soundRef.current) {
      await pausarMusica();
    }
    const nextIndex = getNextTrack();
    setImagenActual(nextIndex);
  };

  const anteriorImagen = async () => {
    animateButtonPress();
    if (isPlaying && soundRef.current) {
      await pausarMusica();
    }
    setImagenActual((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  };

  const toggleShuffle = () => {
    animateButtonPress();
    setIsShuffle(!isShuffle);
  };

  const toggleLoop = () => {
    animateButtonPress();
    setIsLoop(!isLoop);
  };

  const togglePlayPause = async () => {
    animateButtonPress();
    if (isPlaying) {
      await pausarMusica();
    } else {
      if (!soundRef.current) {
        await cargarYReproducirMusica(imagenes[imagenActual].cancion, true);
      } else {
        await reanudarMusica();
      }
    }
  };

  const seleccionarImagen = async (index) => {
    if (isPlaying && soundRef.current) {
      await pausarMusica();
    }
    setImagenActual(index);
  };

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
      if (videoRef.current) {
        videoRef.current.unloadAsync();
      }
    };
  }, []);

  const current = imagenes[imagenActual];

  const getCurrentTime = () => {
    if (isSeeking && playbackStatus?.durationMillis) {
      const seekTime = sliderValue * playbackStatus.durationMillis;
      return formatTime(seekTime);
    }
    return playbackStatus ? formatTime(playbackStatus.positionMillis || 0) : '0:00';
  };

  const getRemainingTime = () => {
    if (isSeeking && playbackStatus?.durationMillis) {
      const seekTime = sliderValue * playbackStatus.durationMillis;
      const remaining = playbackStatus.durationMillis - seekTime;
      return `-${formatTime(remaining)}`;
    }
    return playbackStatus ? `-${formatTime((playbackStatus.durationMillis || 0) - (playbackStatus.positionMillis || 0))}` : '-0:00';
  };

  return (
    <View style={[styles.container, { backgroundColor: current.colorFondo }]}>
      <StatusBar style="light" />

      {/* MODAL DE VIDEO */}
      <Modal
        visible={showVideo}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
      >
        <TouchableWithoutFeedback onPress={toggleVideo}>
          <View style={styles.videoModalOverlay}>
            <Animated.View 
              style={[
                styles.videoContainer,
                {
                  transform: [{ scale: videoScaleAnim }]
                }
              ]}
            >
              <TouchableWithoutFeedback>
                <View style={styles.videoContent}>
                  <Video
                    ref={videoRef}
                    source={current.video}
                    style={styles.videoPlayer}
                    resizeMode="contain"
                    shouldPlay={isPlaying}
                    isLooping={isLoop}
                    onPlaybackStatusUpdate={onVideoStatusUpdate}
                  />
                  
                  <View style={styles.videoControls}>
                    <TouchableOpacity 
                      style={[styles.videoCloseButton, { backgroundColor: current.colorAcento }]}
                      onPress={toggleVideo}
                    >
                      <Ionicons name="close" size={24} color="#000" />
                    </TouchableOpacity>
                    
                    <Text style={[styles.videoTitle, { color: current.colorTexto }]}>
                      {current.titulo}
                    </Text>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* MODAL PARA AGREGAR CANCIONES DESDE URL */}
      <Modal
        visible={showAddForm}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
      >
        <TouchableWithoutFeedback onPress={toggleAddForm}>
          <View style={styles.formModalOverlay}>
            <View style={[styles.formContainer, { backgroundColor: current.colorFondo }]}>
              <TouchableWithoutFeedback>
                <View style={styles.formContent}>
                  <View style={styles.formHeader}>
                    <Text style={[styles.formTitle, { color: current.colorTexto }]}>
                      AGREGAR NUEVA CANCIÓN
                    </Text>
                    <TouchableOpacity 
                      style={[styles.formCloseButton, { backgroundColor: current.colorAcento }]}
                      onPress={toggleAddForm}
                    >
                      <Ionicons name="close" size={20} color="#000" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView style={styles.formFields}>
                    <Text style={[styles.instructionText, { color: current.colorSecundario }]}>
                      Ingresa las URLs de tus archivos multimedia
                    </Text>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        URL del Audio (MP3) *
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="https://ejemplo.com/audio.mp3"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={urlAudio}
                        onChangeText={setUrlAudio}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        URL de la Imagen (JPG/PNG) *
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="https://ejemplo.com/imagen.jpg"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={urlImagen}
                        onChangeText={setUrlImagen}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        URL del Video (MP4)
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="https://ejemplo.com/video.mp4"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={urlVideo}
                        onChangeText={setUrlVideo}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        Título de la Canción *
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="Ej: Mi Canción Favorita"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={titulo}
                        onChangeText={setTitulo}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        Artista
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="Ej: Nombre del Artista"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={artista}
                        onChangeText={setArtista}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        Descripción
                      </Text>
                      <TextInput
                        style={[styles.textInput, styles.textArea, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="Descripción de la canción..."
                        placeholderTextColor={current.colorTexto + '80'}
                        value={descripcion}
                        onChangeText={setDescripcion}
                        multiline
                        numberOfLines={3}
                      />
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: current.colorTexto }]}>
                        Era
                      </Text>
                      <TextInput
                        style={[styles.textInput, { 
                          borderColor: current.colorAcento,
                          color: current.colorTexto 
                        }]}
                        placeholder="ERA DE LA REPÚBLICA"
                        placeholderTextColor={current.colorTexto + '80'}
                        value={era}
                        onChangeText={setEra}
                      />
                    </View>
                  </ScrollView>

                  <View style={styles.formButtons}>
                    <TouchableOpacity 
                      style={[styles.cancelButton, { borderColor: current.colorAcento }]}
                      onPress={toggleAddForm}
                    >
                      <Text style={[styles.cancelButtonText, { color: current.colorAcento }]}>
                        Cancelar
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.addButton, { backgroundColor: current.colorAcento }]}
                      onPress={agregarCancion}
                    >
                      <Text style={styles.addButtonText}>
                        Agregar Canción
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* FONDO CON ANIMACIONES */}
      <View style={styles.background}>
        <Animated.View 
          style={[
            styles.forceField,
            { 
              transform: [{ rotate: forceFieldRotation }],
              borderColor: current.colorAcento + '30'
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.hologramEffect,
            { 
              opacity: hologramOpacity,
              backgroundColor: current.colorSecundario
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.scanLine,
            { 
              transform: [{ translateY: scanLinePosition }],
              backgroundColor: current.colorAcento + '40'
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.particleExplosion,
            { 
              transform: [{ scale: particleScale }],
              opacity: particleOpacity,
              backgroundColor: current.colorAcento
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.saberGlow,
            { 
              transform: [{ scale: saberGlowScale }],
              backgroundColor: current.colorAcento,
              shadowColor: current.colorAcento
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.nebula,
            { 
              transform: [{ scale: nebulaScale }],
              backgroundColor: current.colorAcento + '15'
            }
          ]} 
        />
        
        <Animated.View 
          style={[
            styles.orbit,
            { 
              transform: [{ rotate: rotateInterpolate }],
              borderColor: current.colorAcento + '20'
            }
          ]} 
        />
        
        <Animated.View 
          style={[
            styles.orbit2,
            { 
              transform: [{ rotate: rotateInterpolate2 }],
              borderColor: current.colorSecundario + '15'
            }
          ]} 
        />

        <Animated.View 
          style={[
            styles.centerStar,
            { 
              transform: [{ scale: pulseInterpolate }],
              backgroundColor: current.colorAcento,
              shadowColor: current.colorAcento
            }
          ]} 
        />

        {[...Array(50)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.star,
              {
                left: Math.random() * screenWidth,
                top: Math.random() * screenHeight,
                opacity: starOpacity,
                transform: [{
                  scale: Animated.multiply(
                    starTwinkleAnim,
                    new Animated.Value(Math.random() * 0.5 + 0.5)
                  )
                }]
              }
            ]}
          />
        ))}

        {[...Array(20)].map((_, i) => (
          <Animated.View
            key={`particle-${i}`}
            style={[
              styles.particle,
              {
                left: Math.random() * screenWidth,
                top: Math.random() * screenHeight,
                backgroundColor: current.colorSecundario,
                opacity: pulseAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.1, 0.4]
                })
              }
            ]}
          />
        ))}
      </View>

      {/* CONTENIDO PRINCIPAL */}
      <View style={styles.content}>
        {/* Header */}
        <Animated.View 
          style={[
            styles.header,
            {
              transform: [{ translateY: titleSlideAnim }]
            }
          ]}
        >
          <View style={styles.headerLeft}>
            <Text style={[styles.tituloApp, { color: current.colorTexto }]}>
              HOLOCRON MULTIMEDIA
            </Text>
            <View style={[styles.titleLine, { backgroundColor: current.colorAcento }]} />
            <Text style={[styles.subtitulo, { color: current.colorSecundario }]}>
              {imagenes.length} canciones en tu biblioteca
            </Text>
          </View>
          
          <View style={styles.controlButtons}>
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity 
                style={[styles.controlButton, { borderColor: current.colorAcento }]}
                onPress={toggleAddForm}
              >
                <Ionicons name="add" size={20} color={current.colorAcento} />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View 
              style={[
                styles.controlButtonContainer,
                { 
                  transform: [
                    { scale: buttonScale },
                    { rotate: shuffleRotation }
                  ] 
                }
              ]}
            >
              <TouchableOpacity 
                style={[
                  styles.controlButton,
                  { 
                    borderColor: isShuffle ? current.colorAcento : current.colorSecundario + '60',
                    backgroundColor: isShuffle ? current.colorAcento + '20' : 'transparent'
                  }
                ]}
                onPress={toggleShuffle}
              >
                <Ionicons 
                  name="shuffle" 
                  size={16} 
                  color={isShuffle ? current.colorAcento : current.colorSecundario + '80'} 
                />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View 
              style={[
                styles.controlButtonContainer,
                { 
                  transform: [
                    { scale: buttonScale },
                    { rotate: loopRotation }
                  ] 
                }
              ]}
            >
              <TouchableOpacity 
                style={[
                  styles.controlButton,
                  { 
                    borderColor: isLoop ? current.colorAcento : current.colorSecundario + '60',
                    backgroundColor: isLoop ? current.colorAcento + '20' : 'transparent'
                  }
                ]}
                onPress={toggleLoop}
              >
                <Ionicons 
                  name={isLoop ? "repeat" : "repeat-outline"} 
                  size={16} 
                  color={isLoop ? current.colorAcento : current.colorSecundario + '80'} 
                />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>

        {/* Era Indicator */}
        <Animated.View 
          style={[
            styles.eraContainer,
            {
              transform: [{
                translateX: textGlitchAnim.interpolate({
                  inputRange: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
                  outputRange: [0, -2, 2, -1, 1, 0, -2, 2, -1, 1, 0]
                })
              }]
            }
          ]}
        >
          <Text style={[styles.eraText, { color: current.colorSecundario }]}>
            {current.era}
          </Text>
          <View style={styles.statusIndicators}>
            {isShuffle && (
              <View style={styles.statusIndicator}>
                <Ionicons name="shuffle" size={10} color={current.colorAcento} />
                <Text style={[styles.statusText, { color: current.colorAcento }]}>ALEATORIO</Text>
              </View>
            )}
            {isLoop && (
              <View style={styles.statusIndicator}>
                <Ionicons name="repeat" size={10} color={current.colorAcento} />
                <Text style={[styles.statusText, { color: current.colorAcento }]}>BUCLE</Text>
              </View>
            )}
            {showVideo && (
              <View style={styles.statusIndicator}>
                <Ionicons name="videocam" size={10} color={current.colorAcento} />
                <Text style={[styles.statusText, { color: current.colorAcento }]}>VIDEO</Text>
              </View>
            )}
            {current.artista && (
              <View style={styles.statusIndicator}>
                <Ionicons name="musical-notes" size={10} color={current.colorAcento} />
                <Text style={[styles.statusText, { color: current.colorAcento }]}>URL</Text>
              </View>
            )}
          </View>
        </Animated.View>

        {/* IMAGEN PRINCIPAL */}
        <View style={styles.imageSection}>
          <TouchableOpacity 
            style={styles.imageTouchable}
            onPress={toggleVideo}
            activeOpacity={0.8}
          >
            <Animated.View 
              style={[
                styles.imageContainer,
                {
                  opacity: fadeAnim,
                  transform: [
                    { translateY: slideAnim },
                    { rotate: imageTilt },
                    { scale: rippleScale }
                  ]
                }
              ]}
            >
              <Image 
                source={current.imagen} 
                style={styles.mainImage} 
                resizeMode="cover"
              />
              
              <View style={styles.videoOverlay}>
                <Ionicons name="play-circle" size={50} color={current.colorAcento} />
                <Text style={[styles.videoOverlayText, { color: current.colorTexto }]}>
                  TOCA PARA VER VIDEO
                </Text>
              </View>
              
              <Animated.View 
                style={[
                  styles.imageGlow,
                  {
                    backgroundColor: current.colorAcento,
                    opacity: saberGlowAnim,
                    transform: [{ scale: saberGlowScale }]
                  }
                ]} 
              />
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* Información de la canción */}
        <Animated.View 
          style={[
            styles.songInfo,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={[styles.songTitle, { color: current.colorTexto }]}>
            {current.titulo}
          </Text>
          <Text style={[styles.songDescription, { color: current.colorSecundario }]}>
            {current.descripcion}
          </Text>
          {current.artista && (
            <Text style={[styles.artistText, { color: current.colorAcento }]}>
              por {current.artista}
            </Text>
          )}
        </Animated.View>

        {/* BARRA DE PROGRESO */}
        <View style={styles.progressSection}>
          <Slider
            value={sliderValue}
            onValueChange={handleSliderValueChange}
            onSlidingComplete={handleSliderSlidingComplete}
            minimumValue={0}
            maximumValue={1}
            style={styles.slider}
            thumbTintColor={current.colorAcento}
            minimumTrackTintColor={current.colorAcento}
            maximumTrackTintColor={current.colorSecundario + '40'}
          />
          
          <View style={styles.timeContainer}>
            <Text style={[styles.timeText, { color: current.colorSecundario }]}>
              {getCurrentTime()}
            </Text>
            <Text style={[styles.timeText, { color: current.colorSecundario }]}>
              {getRemainingTime()}
            </Text>
          </View>
        </View>

        {/* CONTROLES DE MÚSICA */}
        <View style={styles.controlsSection}>
          <View style={styles.mainControls}>
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity 
                style={[styles.navButton, { borderColor: current.colorAcento }]}
                onPress={anteriorImagen}
              >
                <Ionicons name="play-skip-back" size={24} color={current.colorAcento} />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View 
              style={[
                styles.playButtonContainer,
                { 
                  transform: [
                    { scale: buttonScale },
                    { scale: pulseInterpolate }
                  ] 
                }
              ]}
            >
              <TouchableOpacity 
                style={[styles.playButton, { backgroundColor: current.colorAcento }]}
                onPress={togglePlayPause}
              >
                <Ionicons 
                  name={isPlaying ? "pause" : "play"} 
                  size={32} 
                  color="#000" 
                />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity 
                style={[styles.navButton, { borderColor: current.colorAcento }]}
                onPress={siguienteImagen}
              >
                <Ionicons name="play-skip-forward" size={24} color={current.colorAcento} />
              </TouchableOpacity>
            </Animated.View>
          </View>

          <View style={styles.statusContainer}>
            <View style={styles.statusIndicator}>
              <Animated.View 
                style={[
                  styles.statusDot, 
                  { 
                    backgroundColor: current.colorAcento,
                    opacity: isPlaying ? pulseAnim : 0.3,
                    transform: [{ scale: isPlaying ? pulseInterpolate : 1 }]
                  }
                ]} 
              />
              <Text style={[styles.statusText, { color: current.colorSecundario }]}>
                {isPlaying ? 'REPRODUCIENDO' : 'PAUSADO'}
                {isLoop ? ' • BUCLE' : ''}
                {isShuffle ? ' • ALEATORIO' : ''}
                {showVideo ? ' • VIDEO' : ''}
                {current.artista ? ' • URL' : ' • LOCAL'}
                {isSeeking ? ' • BUSCANDO...' : ''}
              </Text>
            </View>
          </View>
        </View>

        {/* Indicadores de Navegación */}
        <View style={styles.indicadoresContainer}>
          <View style={styles.puntosContainer}>
            {imagenes.map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => seleccionarImagen(index)}
                style={styles.puntoTouchable}
              >
                <Animated.View 
                  style={[
                    styles.punto,
                    { 
                      backgroundColor: index === imagenActual 
                        ? current.colorAcento 
                        : current.colorSecundario + '60',
                      transform: [{
                        scale: index === imagenActual ? pulseInterpolate : 1
                      }]
                    }
                  ]} 
                />
              </TouchableOpacity>
            ))}
          </View>
          
          <Text style={[styles.indicadorTexto, { color: current.colorSecundario }]}>
            {String(imagenActual + 1).padStart(2, '0')} / {String(imagenes.length).padStart(2, '0')}
          </Text>
        </View>

        {/* Miniaturas */}
        <View style={styles.miniaturasContainer}>
          <Text style={[styles.miniaturasTitle, { color: current.colorTexto }]}>
            TU BIBLIOTECA MUSICAL
          </Text>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.miniaturasScrollView}
            contentContainerStyle={styles.miniaturasContent}
          >
            {imagenes.map((imagen, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => seleccionarImagen(index)}
                style={[
                  styles.miniaturaCard,
                  {
                    borderColor: index === imagenActual ? current.colorAcento : 'transparent',
                  }
                ]}
              >
                <Image 
                  source={imagen.imagen} 
                  style={styles.imagenMiniatura}
                  resizeMode="cover"
                />
                {index === imagenActual && (
                  <View style={[styles.thumbnailIndicator, { backgroundColor: current.colorAcento }]} />
                )}
                {imagen.artista && (
                  <View style={[styles.urlBadge, { backgroundColor: current.colorAcento }]}>
                    <Text style={styles.urlBadgeText}>URL</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: current.colorSecundario + 'CC' }]}>
            HOLOCRON MULTIMEDIA • {imagenes.length} CANCIONES
          </Text>
        </View>
      </View>
    </View>
  );
}

// ESTILOS COMPLETOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  
  // ESTILOS PARA VIDEO
  videoModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoContainer: {
    width: '95%',
    height: '80%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  videoContent: {
    flex: 1,
    position: 'relative',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  videoControls: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '800',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  videoOverlayText: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 10,
    letterSpacing: 1,
  },
  imageTouchable: {
    borderRadius: 12,
    overflow: 'hidden',
  },

  // ESTILOS PARA SLIDER
  progressSection: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // ESTILOS DEL FORMULARIO
  formModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  formContainer: {
    width: '100%',
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  formContent: {
    flex: 1,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '800',
    flex: 1,
  },
  formCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formFields: {
    padding: 20,
    maxHeight: 400,
  },
  instructionText: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 1,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    flex: 2,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },

  // ESTILOS EXISTENTES
  forceField: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 1000,
    opacity: 0.1,
  },
  hologramEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.05,
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.6,
  },
  particleExplosion: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 100,
    height: 100,
    borderRadius: 50,
    marginLeft: -50,
    marginTop: -50,
    opacity: 0,
  },
  saberGlow: {
    position: 'absolute',
    top: '30%',
    right: '10%',
    width: 100,
    height: 4,
    borderRadius: 2,
    opacity: 0.3,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  imageGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 16,
    opacity: 0.1,
  },
  playButtonContainer: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  controlButtonContainer: {},
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  statusIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginTop: 8,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tituloApp: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 2,
  },
  titleLine: {
    width: 60,
    height: 2,
    borderRadius: 1,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  eraContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  eraText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  imageContainer: {
    width: 300,
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 15,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  songInfo: {
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1,
  },
  songDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  artistText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
  },
  controlsSection: {
    marginBottom: 30,
    alignItems: 'center',
  },
  mainControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    gap: 40,
  },
  navButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  indicadoresContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  puntosContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  puntoTouchable: {
    padding: 6,
  },
  punto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  indicadorTexto: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  miniaturasContainer: {
    marginBottom: 20,
    flex: 1,
  },
  miniaturasTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 15,
    letterSpacing: 2,
  },
  miniaturasScrollView: {
    flex: 1,
  },
  miniaturasContent: {
    paddingRight: 20,
  },
  miniaturaCard: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 2,
    overflow: 'hidden',
    marginRight: 12,
    position: 'relative',
  },
  imagenMiniatura: {
    width: '100%',
    height: '100%',
  },
  thumbnailIndicator: {
    position: 'absolute',
    bottom: 2,
    left: '25%',
    right: '25%',
    height: 2,
    borderRadius: 1,
  },
  urlBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  urlBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#000',
  },
  footer: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  footerText: {
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 2,
    fontWeight: '700',
  },
  nebula: {
    position: 'absolute',
    top: '-50%',
    left: '-25%',
    width: '150%',
    height: '150%',
    borderRadius: 500,
    opacity: 0.3,
  },
  orbit: {
    position: 'absolute',
    top: '10%',
    left: '5%',
    width: 300,
    height: 300,
    borderWidth: 1,
    borderRadius: 150,
  },
  orbit2: {
    position: 'absolute',
    bottom: '15%',
    right: '5%',
    width: 250,
    height: 250,
    borderWidth: 1,
    borderRadius: 125,
  },
  centerStar: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 4,
    height: 4,
    borderRadius: 2,
    marginLeft: -2,
    marginTop: -2,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  star: {
    position: 'absolute',
    width: 2,
    height: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
});

export default App;