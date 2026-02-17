import Header from "./components/Header";
import Footer from "./components/Footer";
import Food from "./components/Food";
import Card from "./components/Card";

function App () {
  return (
    <div>
    <Header/>
    <main>
      <h2>Welcome to my website !</h2>
      <Food />
    </main>
    <Footer />
  </div>
  );
}
export default App;