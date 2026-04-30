import { WebView } from 'react-native-webview';
import React, { useRef, useEffect } from 'react';

interface EngineProps {
  onBestMove: (move: string) => void;
  onReady?: () => void;
}

export class Engine {
  private onBestMove: (move: string) => void;
  private onReady?: () => void;
  private webViewRef: any = null;

  constructor(onBestMove: (move: string) => void, onReady?: () => void) {
    this.onBestMove = onBestMove;
    this.onReady = onReady;
  }

  setWebViewRef(ref: any) {
    this.webViewRef = ref;
  }

  sendCommand(cmd: string) {
    if (this.webViewRef) {
      const script = `window.onMessage({ data: JSON.stringify({ type: 'cmd', payload: '${cmd}' }) })`;
      this.webViewRef.injectJavaScript(script);
    }
  }

  onMessage(event: any) {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'ready' && this.onReady) {
        this.onReady();
      } else if (data.type === 'bestmove') {
        this.onBestMove(data.payload);
      }
    } catch (e) {
      console.error('Engine message error:', e);
    }
  }
}

export const EngineView: React.FC<{ engine: Engine }> = ({ engine }) => {
  const ref = useRef<WebView>(null);

  useEffect(() => {
    if (ref.current) {
      engine.setWebViewRef(ref.current);
    }
  }, [ref.current]);

  return (
    <WebView
      ref={ref}
      style={{ width: 0, height: 0, position: 'absolute' }}
      source={require('../assets/stockfish.html')}
      onMessage={(e) => engine.onMessage(e)}
      javaScriptEnabled={true}
    />
  );
};
