import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';


export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#0a0a1a', dark: '#050510' }}
      headerImage={     
        <Image
          source={require('@/assets/images/jedi-cat.png')}
          style={styles.reactLogo}
        />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedView style={styles.titleGlow}>
          <ThemedText style={styles.petName}>MESTRA JEDI</ThemedText>
        </ThemedView>
        <ThemedView style={styles.subtitleContainer}>
            <ThemedView style={styles.dots} />
          <ThemedText style={styles.jediTitle}>· Guardiã do Equilíbrio ·</ThemedText>
            <ThemedView style={styles.dots} />
        </ThemedView>
      </ThemedView>

      <ThemedView style={[styles.stepContainer, styles.terminalContainer]}>
        <ThemedView style={styles.terminalHeader}>
          <ThemedView style={styles.terminalButtons}>
            <ThemedView style={[styles.terminalButton, styles.closeButton]} />
            <ThemedView style={[styles.terminalButton, styles.minimizeButton]} />
            <ThemedView style={[styles.terminalButton, styles.expandButton]} />
          </ThemedView>
          <ThemedText style={styles.terminalTitle}>jedi_profile.dat</ThemedText>
        </ThemedView>
        <ThemedText style={styles.petInfo}> Ordem: Jedi Felina</ThemedText>
        <ThemedText style={styles.petInfo}> Idade: 9 anos (Sábia)</ThemedText>
        <ThemedText style={styles.petInfo}> Alinhamento: Luz e Trapaça</ThemedText>
        <ThemedView style={styles.terminalCursor}>
          <ThemedText style={styles.cursorText}>_</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={[styles.stepContainer, styles.forceContainer]}>
        <ThemedView style={styles.quoteMarks}>""</ThemedView>
        <ThemedText style={styles.petFact}>
          "Que a Força esteja com você... mas só se você trouxer petiscos."
        </ThemedText>
  <ThemedView style={styles.forceGlow} />
      </ThemedView>

    

      <ThemedView style={[styles.stepContainer, styles.missionContainer]}>
        <ThemedView style={styles.sectionHeader}>
          <ThemedText style={styles.sectionIcon}></ThemedText>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Missão Atual:</ThemedText>
        </ThemedView>
        <ThemedText style={styles.datapadText}>
          Proteger o ambiente das energias negativas e garantir que todos os cochilos 
          ocorram nos locais estrategicamente mais inconvenientes possíveis.
        </ThemedText>
        <ThemedView style={styles.statusBar}>
          <ThemedText style={styles.statusText}>STATUS: ATIVA</ThemedText>
          <ThemedView style={styles.statusLight} />
        </ThemedView>
      </ThemedView>

      <ThemedView style={[styles.stepContainer, styles.warningContainer]}>
        <ThemedView style={styles.warningHeader}>
          <ThemedText style={styles.warningIcon}>⚠️</ThemedText>
          <ThemedText type="subtitle" style={styles.warningTitle}>Alerta do Conselho Jedi:</ThemedText>
        </ThemedView>
        <ThemedText style={styles.warningText}>
          "Apesar da aparência de anciã sábia, Jedi pode te ignorar 
          completamente se você não tiver algum petisco. A rabugice é proporcional 
          à sua utilidade como servo humano."
        </ThemedText>
      </ThemedView>

     
      <ThemedView style={[styles.stepContainer, styles.weaknessContainer]}>
        <ThemedView style={styles.sectionHeader}>
          <ThemedText style={styles.sectionIcon}></ThemedText>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Fraquezas Conhecidas:</ThemedText>
        </ThemedView>
        <ThemedView style={styles.weaknessList}>
          <ThemedView style={styles.weaknessItem}>
            <ThemedView style={styles.weaknessIndicator}>!</ThemedView>
            <ThemedText style={styles.weaknessText}>Latas de atum abrem portais dimensionais</ThemedText>
          </ThemedView>
          <ThemedView style={styles.weaknessItem}>
            <ThemedView style={styles.weaknessIndicator}>!</ThemedView>
            <ThemedText style={styles.weaknessText}>Caneta lasers são irresistíveis</ThemedText>
          </ThemedView>
          <ThemedView style={styles.weaknessItem}>
            <ThemedView style={styles.weaknessIndicator}>!</ThemedView>
            <ThemedText style={styles.weaknessText}>Caixa de papelão é um santuário sagrado</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 16,
    minHeight: 88,
  },
  titleGlow: {
    backgroundColor: 'rgba(76, 201, 240, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  subtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dots: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#f72585',
  },
  stepContainer: {
    gap: 10,
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  terminalContainer: {
    backgroundColor: '#000',
    borderColor: '#4cc9f0',
    borderWidth: 2,
  },
  terminalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  terminalButtons: {
    flexDirection: 'row',
    gap: 5,
  },
  terminalButton: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  closeButton: {
    backgroundColor: '#ff5f57',
  },
  minimizeButton: {
    backgroundColor: '#ffbd2e',
  },
  expandButton: {
    backgroundColor: '#28ca42',
  },
  terminalTitle: {
    color: '#4cc9f0',
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  terminalCursor: {
    alignSelf: 'flex-start',
  },
  cursorText: {
    color: '#4cc9f0',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 16,
  },
  reactLogo: {
    height: 175,
    width: 175,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  datapadContainer: {
    borderColor: '#b5179e',
    backgroundColor: 'rgba(181, 23, 158, 0.05)',
  },
  missionContainer: {
    borderColor: '#f72585',
    backgroundColor: 'rgba(247, 37, 133, 0.05)',
  },
  wisdomContainer: {
    borderColor: '#ffaa00',
    backgroundColor: 'rgba(255, 170, 0, 0.05)',
    position: 'relative',
  },
  weaknessContainer: {
    borderColor: '#ff0055',
    backgroundColor: 'rgba(255, 0, 85, 0.05)',
  },
  forceContainer: {
    borderColor: '#f72585',
    backgroundColor: 'rgba(247, 37, 133, 0.1)',
    position: 'relative',
    alignItems: 'center',
  },
  warningContainer: {
    borderColor: '#ffaa00',
    backgroundColor: 'rgba(255, 170, 0, 0.1)',
    borderWidth: 2,
  },
  petName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4cc9f0',
    textShadowColor: 'rgba(76, 201, 240, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 3,
  },
  jediTitle: {
    fontSize: 14,
    color: '#f72585',
    fontStyle: 'italic',
    letterSpacing: 2,
    fontWeight: '500',
  },
  petInfo: {
    fontSize: 16,
    color: '#4cc9f0',
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  datapadText: {
    fontSize: 16,
    color: '#e0e0e0',
    lineHeight: 22,
  },
  petFact: {
    fontSize: 15,
    fontStyle: 'italic',
    color: '#f72585',
    textAlign: 'center',
    padding: 12,
    lineHeight: 20,
    fontWeight: '500',
  },
  quoteMarks: {
    position: 'absolute',
    top: 10,
    left: 20,
    opacity: 0.3,
  },
  forceGlow: {
    position: 'absolute',
    bottom: -10,
    width: '80%',
    height: 4,
    backgroundColor: '#f72585',
    borderRadius: 2,
    opacity: 0.6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  sectionIcon: {
    fontSize: 18,
  },
  sectionTitle: {
    color: '#4cc9f0',
    fontWeight: 'bold',
    fontSize: 18,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#b5179e',
    width: '75%',
    borderRadius: 2,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    padding: 8,
    backgroundColor: 'rgba(247, 37, 133, 0.1)',
    borderRadius: 8,
  },
  statusText: {
    color: '#f72585',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  statusLight: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#28ca42',
    marginLeft: 'auto',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  warningIcon: {
    fontSize: 20,
  },
  warningTitle: {
    color: '#ffaa00',
    fontWeight: 'bold',
  },
  warningText: {
    color: '#ffaa00',
    lineHeight: 20,
  },
  wisdom: {
    fontStyle: 'italic',
    color: '#ffaa00',
    lineHeight: 22,
    textAlign: 'center',
    fontSize: 16,
  },
  ancientBorder: {
    position: 'absolute',
    bottom: 0,
    left: '10%',
    right: '10%',
    height: 2,
    backgroundColor: '#ffaa00',
    opacity: 0.3,
    borderRadius: 1,
  },
  weaknessList: {
    gap: 8,
  },
  weaknessItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 8,
    backgroundColor: 'rgba(255, 0, 85, 0.1)',
    borderRadius: 8,
  },
  weaknessIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ff0055',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weaknessText: {
    color: '#ff0055',
    fontWeight: '500',
    flex: 1,
  },
  highlight: {
    color: '#f72585',
    fontWeight: '600',
    fontStyle: 'italic',
    backgroundColor: 'rgba(247, 37, 133, 0.1)',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
});