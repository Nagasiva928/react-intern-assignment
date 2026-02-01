import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 space-y-12">
      <TodoApp />
      <UserForm />
      <MultiProgressBar />
      <CountdownTimer />
      <SearchList />
    </div>
  );
}

export default App;

