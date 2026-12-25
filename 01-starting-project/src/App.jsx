import { useState } from 'react';

import Header from './components/Header/Header.jsx';
import TabButton from './components/TabButton.jsx';
import CoreConcepts from './components/CoreConcepts.jsx';
import { EXAMPLES } from './data.js';

function App() {

  return (
    <Fragment>
      <Header />
      <main>
        <CoreConcepts />
      </main>
    </Fragment>
  );
}

export default App;
