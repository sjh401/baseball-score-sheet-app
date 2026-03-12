import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header class="">
        <div class="flex-flow-row">
          Date:
          <div class="header-half">
          </div>
        </div>
        <div class="flex-flow-row">
          Location:
          <div class="header-half">
          </div>
        </div>
        <div class="flex-flow-row">
          Home:
          <div class="header-full">
          </div>
        </div>
        <div class="flex-flow-row">
          Visitor:
          <div class="header-full">
          </div>
        </div>
      </header>
      <main>
        {/* game set up */}
        <div class="border-solid-3">
          <div class="flex-flow-row space-evenly main-row-1">
            <div style={{width: 100 + "px"}} class="border-right-solid-2 text-center width-50px">Bo.</div>
            <div class="border-right-solid-2 text-center width-50px">No.</div>
            <div class="border-right-solid-2 text-center width-300px">Name</div>
            <div class="border-right-solid-2 text-center width-50px">PO</div>
            <div class="border-right-solid-2 text-center width-150px">1</div>
            <div class="border-right-solid-2 text-center width-150px">2</div>
            <div class="border-right-solid-2 text-center width-150px">3</div>
            <div class="border-right-solid-2 text-center width-150px">4</div>
            <div class="border-right-solid-2 text-center width-150px">5</div>
            <div class="border-right-solid-2 text-center width-150px">6</div>
            <div class="border-right-solid-2 text-center width-150px">7</div>
            <div class="border-right-solid-2 text-center width-150px">8</div>
            <div class="border-right-solid-2 text-center width-150px">9</div>
            <div class="border-right-solid-2 text-center width-150px">10</div>
            <div class="border-right-solid-2 text-center width-150px">11</div>
            <div class="border-right-solid-2 text-center width-150px">12</div>
            <div class="border-right-solid-2 text-center width-200px">Sum</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
