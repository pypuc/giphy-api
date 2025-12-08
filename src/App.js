import GifSearch from "./components/GifSearch";
import GifList from "./components/GifList";
import "./components/Style.css";
import { Component } from "react";

class App extends Component {
  state = {
    keyword: "",
  };

  handleSearch = (newKeyword) => {
    this.setState({ keyword: newKeyword });
  };

  render() {
    return (
      <div className="container">
        <h1 className="title">Знайди гіфку</h1>
        <GifSearch onSearch={this.handleSearch} />
        <GifList keyword={this.state.keyword} />
      </div>
    );
  }
}
export default App;
