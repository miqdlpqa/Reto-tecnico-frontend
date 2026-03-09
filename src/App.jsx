import { ConfigProvider } from 'antd';
import esES from 'antd/locale/es_ES';
import AppLayout from './components/Layout';
import './App.css';

function App() {
  return (
    <ConfigProvider locale={esES}>
      <AppLayout />
    </ConfigProvider>
  );
}

export default App;
