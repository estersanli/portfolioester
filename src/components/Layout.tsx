import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
export default function Layout(){const {pathname} = useLocation(); useEffect(()=>{window.scrollTo({top:0,behavior:'auto'});},[pathname]);return <div className="min-h-screen flex flex-col bg-bg text-text"><Header/><main className="flex-1 pt-16" id="conteudo"><Outlet/></main><Footer/></div>}
