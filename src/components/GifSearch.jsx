import { Component } from "react";
import "./Style.css";

class GifSearch extends Component {
  state = {
    inputValue: "",
  };

  handleChange = (e) => {
    this.setState({ inputValue: e.target.value });
  };

  handleClick = () => {
    this.props.onSearch(this.state.inputValue);
  };

  render() {
    return (
      <div className="div-search">
        <input
          className="search"
          type="text"
          placeholder="Пиши сюди"
          value={this.state.inputValue}
          onChange={this.handleChange}
        />
        <button className="button" onClick={this.handleClick}>Пошук</button>
      </div>
    );
  }
}

export default GifSearch;
