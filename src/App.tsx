import NucleusReact, { NucleusBox, NucleusCode } from "nucleus-react-js";
import { configApp } from "./App.config";
import DarkModeReact from "./components/DarkModeReact";
import "./App.css";

function App() {
  return (
    <NucleusReact config={configApp}>
      <NucleusBox className="example" title="Default">
        <NucleusCode language="tsx">{`<DarkModeReact />`}</NucleusCode>
        <DarkModeReact data-testid="btn-darkmode" />
      </NucleusBox>

      <NucleusBox className="example" title="Prop hiddenLabel">
        <NucleusCode language="tsx">{`<DarkModeReact hiddenLabel />`}</NucleusCode>
        <DarkModeReact hiddenLabel />
      </NucleusBox>

      <NucleusBox className="example" title="Prop hiddenIcon">
        <NucleusCode language="tsx">{`<DarkModeReact hiddenIcon />`}</NucleusCode>
        <DarkModeReact hiddenIcon />
      </NucleusBox>

      <NucleusBox className="example" title="Props labelDark and labelLight">
        <NucleusCode language="tsx">{`<DarkModeReact
  labelDark="Tema escuro"
  labelLight="Tema claro"
/>`}</NucleusCode>
        <DarkModeReact labelDark="Tema escuro" labelLight="Tema claro" />
      </NucleusBox>

      <NucleusBox className="example" title="Style modification and usage in your styles">
        <NucleusCode language="css">{`body {
  --dm-color-primary: #61dafb;
  --dm-color-secondary: #34495e;
  --dm-color-text: #222;
  --dm-color-background: #fff;
}

body.darkmode {
  --dm-color-text: #fff;
  --dm-color-background: #222;
}`}</NucleusCode>
        <p>Create your color variables and update them with the <code>.darkmode</code> class.</p>
      </NucleusBox>

      <NucleusBox className="example" title="How it works">
        <p>When DarkModeReact is on a page, the <code>darkmode</code> or <code>lightmode</code> class is set on the document body.</p>
        <p>The current mode is saved in localStorage under the <code>darkmode</code> key.</p>
        <p>Use <code>body.darkmode</code> in your styles, ideally with CSS color variables that change with the body class.</p>
      </NucleusBox>
    </NucleusReact>
  );
}

export default App;
