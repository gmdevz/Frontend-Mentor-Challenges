import Card from "./components/Card";
import supervisorIcon from "./assets/icon-supervisor.svg";
import teamBuilderIcon from "./assets/icon-team-builder.svg";
import karmaIcon from "./assets/icon-karma.svg";
import calculatorIcon from "./assets/icon-calculator.svg";

function App() {
  return (
    <main className="bg-neutral-light-gray flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <header className="mb-16 max-w-xl text-center">
        <h1 className="text-neutral-dark-blue text-2xl leading-tight font-extralight">
          Reliable, efficient delivery
        </h1>
        <h2 className="text-neutral-dark-blue text-2xl leading-tight font-semibold">
          Powered by Technology
        </h2>
        <p className="text-neutral-grayish-blue text-body mt-4">
          Our Artificial Intelligence powered tools use millions of project data{" "}
          <br />
          points to ensure that your project is successful
        </p>
      </header>

      <section className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="flex items-center">
          <Card
            title="Supervisor"
            description="Monitors activity to identify project roadblocks"
            icon={supervisorIcon}
            color="border-primary-cyan"
          />
        </div>

        {/* Middle column with stacked cards */}
        <div className="flex flex-col gap-6">
          <Card
            title="Team Builder"
            description="Scans our talent network to create the optimal team for your project"
            icon={teamBuilderIcon}
            color="border-primary-red"
          />
          <Card
            title="Karma"
            description="Regularly evaluates our talent to ensure quality"
            icon={karmaIcon}
            color="border-primary-orange"
          />
        </div>

        {/* Right column */}
        <div className="flex items-center">
          <Card
            title="Calculator"
            description="Uses data from past projects to provide better delivery estimates"
            icon={calculatorIcon}
            color="border-primary-blue"
          />
        </div>
      </section>
    </main>
  );
}

export default App;
