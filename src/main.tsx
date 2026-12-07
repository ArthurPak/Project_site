import {Component, StrictMode, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter} from 'react-router-dom';
import App from './App';
import './styles/index.css';

class AppBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state = {failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(error:unknown){console.error('Admissions render error:',error);}
  render(){
    if(this.state.failed) return <main className="shell py-12"><h1 className="text-3xl font-semibold">Admissions</h1><p className="my-4">Не удалось загрузить страницу. Попробуйте обновить сайт.</p><a className="button" href={import.meta.env.BASE_URL}>На главную</a></main>;
    return this.props.children;
  }
}
createRoot(document.getElementById('root')!).render(<StrictMode><AppBoundary><HashRouter><App/></HashRouter></AppBoundary></StrictMode>);
