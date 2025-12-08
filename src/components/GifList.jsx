import { Component } from "react";
import "./Style.css";

class GifList extends Component {
  state = {
    gifs: [],
  };

  componentDidUpdate(prevProps) {
    const { keyword } = this.props;

    if (keyword.length === 0) return;
    if (prevProps.keyword === keyword) return;

    this.fetchGifs(keyword);
  }

  fetchGifs = (keyword) => {
    const API_KEY = "z1liYxTmFOY7sLX46FTer3CLYbla99QV";
    const URL = `https://api.giphy.com/v1/gifs/search?q=${keyword}&api_key=${API_KEY}&limit=12`;

    fetch(URL)
      .then(response => response.json())
      .then(result => this.setState({ gifs: result.data }));
  };

  render() {
    return (
      <div className="gif-list-container">
        <h2 className="text">Результати:</h2>

        <div className="gif-grid">
          {this.state.gifs.map((gif) => (
            <img
              key={gif.id}
              src={gif.images.fixed_height.url}
              alt="gif"
              className="gif-item"
            />
          ))}
        </div>
      </div>
    );
  }
}

export default GifList;
