import Counter from '../components/Counter';
import Panel from '../components/Panel';
import ServerInfo from '../components/ServerInfo';

export default function page() {
  return (
    <>
      <h1>조합 규칙 연습</h1>
      <Counter initial={10} label="좋아요" />
      <Panel>
        <ServerInfo />
      </Panel>
    </>
  );
}
