import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/pages/Home'
import Overview from './components/pages/Overview'
import Gameplay from './components/pages/Gameplay'
import Cards from './components/pages/Cards'
import Artists from './components/pages/Artists'
import Songs from './components/pages/Songs'
import Leagues from './components/pages/Leagues'
import Missions from './components/pages/Missions'
import Economy from './components/pages/Economy'
import Tips from './components/pages/Tips'
import Glossary from './components/pages/Glossary'
import Sources from './components/pages/Sources'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="overview" element={<Overview />} />
        <Route path="gameplay" element={<Gameplay />} />
        <Route path="cards" element={<Cards />} />
        <Route path="artists" element={<Artists />} />
        <Route path="songs" element={<Songs />} />
        <Route path="leagues" element={<Leagues />} />
        <Route path="missions" element={<Missions />} />
        <Route path="economy" element={<Economy />} />
        <Route path="tips" element={<Tips />} />
        <Route path="glossary" element={<Glossary />} />
        <Route path="sources" element={<Sources />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
