import { Footer } from "./components/footer";
import { NavigationBar } from "./components/navigation-bar";
import { PageContainer } from "./components/page-container";
import { About } from "./features/about";
import { Contact } from "./features/contact";
import { Experience } from "./features/experience/experience";
import { Expertise } from "./features/expertise";

function App() {
  return (
    <PageContainer>
      <NavigationBar />
      <About />
      <Experience />
      <Expertise />
      <Contact />
      <Footer />
    </PageContainer>
  );
}

export default App;
