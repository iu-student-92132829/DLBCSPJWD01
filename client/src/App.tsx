import type { Component } from 'solid-js';
import Header from './components/Header';
import Content from './components/Content';

const App: Component = () => {
  return (
    <div id="app" class="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header />
      <main class="flex flex-1 flex-col">
        <Content />
      </main>
    </div>
  );
};

export default App;
