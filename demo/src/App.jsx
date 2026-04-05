import "./App.css"
import "./index.css"
import { Posts } from "./components/Posts";

// when we use react we can't get easily so we have to use useeffect
const App = () => {

  return (
    <section className="main-section">
      <Posts />
    </section>
  )

}
export default App;