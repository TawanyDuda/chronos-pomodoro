//PascalCase
//HeaderHaeding- ExemploDeComponente
import { Heading } from './components/Heading';

import './styles/theme.css';
import './styles/global.css';
export function App() {
  console.log('Oi');

  return ( //Só pode ter um elemento pai
    //ReactFragment
    <> 
      <Heading>Olá mundo</Heading>
      <Heading>Olá mundo 2</Heading>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Provident, esse earum ut nam, tempora soluta laboriosam inventore deserunt labore eligendi, 
          totam alias cumque non iure? Omnis natus aut assumenda eius!
      </p>
    </>
  );
}
