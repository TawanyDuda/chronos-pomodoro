import { Heading } from './components/Heading';

import './styles/theme.css';
import './styles/global.css';
import { TimerIcon } from 'lucide-react';

export function App() {
  return ( //Só pode ter um elemento pai
    //ReactFragment
    <> 
      <Heading>
        Olá mundo eu ao viv00000
        <button>
          <TimerIcon/>
        </button>
      </Heading>

      <p>testando escrita
      </p>
    </>
  );
}
