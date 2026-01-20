// import logo from './logo.svg';
import './App.css';
import {use, useState} from 'react';

function Article(props) {
  return <article>
        <h2>{props.title}</h2>
        {props.body}
      </article>
}

function Header(props) {
  return <header className="App-header">
        <h1><a href="/" onClick={(event)=>{
          event.preventDefault();
          props.onChangeMode();
        }}>{props.title}</a></h1>
      </header>
}

function Nav(props) {
  const lis = []
  for(let i=0; i<props.topics.length; i++){
    let t = props.topics[i];
    lis.push(<li key={t.id}>
      <a id={t.id} href={'/read/'+t.id} onClick={event=>{ 
        event.preventDefault();
        props.onChangeMode(Number(event.target.id));
      }}>{t.title}</a>
    </li>)
  }
 return <nav>
        <ol>
          {lis}
        </ol>
      </nav>
}

function Create(props){
  return <article>
    <h2>Create</h2>
    <form onSubmit={event=>{
      event.preventDefault();
      const title = event.target.title.value;
      const body = event.target.body.value;
      props.onCreate(title, body);
    }}>
      <input type="text" name="title" placeholder="제목을 입력해 주세요." />
      <textarea name="body" placeholder="내용을 입력하세요."></textarea>
      {/* <button type="button">등록</button> */}
      <input type="submit" value="등록"/>
    </form>
  </article>
}

function Update(props){
  const [title, setTitle] = useState(props.title);
  const [body, setBody] = useState(props.body);
  return <article>
    <h2>Update</h2>
    <form onSubmit={event=>{
      event.preventDefault();
      const title = event.target.title.value;
      const body = event.target.body.value;
      props.onUpdate(title, body);
    }}>
    <input type="text" name="title" placeholder="title을 입력하세요" value={title} onChange={event=>{
      console.log(event.target.value);
      setTitle(event.target.value);
    }}/>
    <textarea name="body" placeholder="body 본문을 입력하세요" value={body} onChange={event=>{
      setBody(event.target.value);
    }}></textarea>
    <input type="submit" value="Update"/>
    </form>
  </article>
}

function App() {
  // const mode = 'WELCOME'; => useState 사용하여 업그레이드
  // [1] const _mode = uiseState('WEBCOME');
  // [2] const mode = _mode[0];
  // [3] const setMode = _mode[1];
  // ↓ [1]~[3] 축약형
  const [mode, setMode] = useState('WELCOME');
  const [id, setId] = useState(null);
  const [nextId, setNextId] = useState(4);
  const [topics, setTopics] = useState([
    {id: 1, title: '리액트를 학습해봅시다', body: '리액트 학습하기 위해 설치부터 진행해보아요'},
    {id: 2, title: '두쫀쿠 〰️🤘🏻', body: '아직도 못먹어본 두쫀쿠 ㅠㅠ'},
    {id: 3, title: '오후가 되니 점점 출출해지네요', body: '오늘 저녁엔 치맥을 먹어볼까나'}
  ]);

  let content= null;
  let contextControl = null;
  // mode 값에 대한 조건문
  if(mode === 'WELCOME') { // mode가 WELCOME 일 경우
    content = <Article title="WELCOME" body="🚀"></Article>
  } else if(mode ==='READ') { // mode가 READ 일 경우
    let title, body = null;
    // id state 와 일치하는 topics의 원소 찾기
    for(let i=0; i<topics.length; i++){
      // console.log(topics[i].id, id);
      if(topics[i].id === id) {
        title = topics[i].title;
        body = topics[i].body;
      }
    }
    content = <Article title={title} body={body}></Article>
    contextControl = <>
      <a href={'/update/'+id} className="link" onClick={event=>{
        event.preventDefault();
        setMode('UPDATE');
      }}>Update</a>
      <button type="button" className="link" onClick={()=>{
        const newTopics = []
        for(let i=0; i<topics.length;i++){
          if(topics[i].id !== id){
            newTopics.push(topics[i])
          }
        }
        setTopics(newTopics);
        setMode('WELCOME');
      }}>Delete</button>
    </>
  } else if(mode === 'CREATE') {
    content = <Create onCreate={(_title, _body)=>{
      const newTopic = {id:nextId, title:_title, body:_body}
      const newTopics = [...topics]
      newTopics.push(newTopic);
      setTopics(newTopics);
      setMode('READ');
      setId(nextId);
      setNextId(nextId+1);
    }}></Create>
  } else if(mode === 'UPDATE'){
    let title, body = null;
    for(let i=0; i<topics.length; i++){
      if(topics[i].id === id) {
        title = topics[i].title;
        body = topics[i].body;
      }
    }
    content = <Update title={title} body={body} onUpdate={(title, body)=>{
      console.log(title, body);
      const newTopics = [...topics]
      const updatedTopic = {id:id, title:title, body:body}
      for(let i=0; newTopics.length; i++){
        if(newTopics[i].id === id){
          newTopics[i] = updatedTopic;
          break;
        }
      }
      setTopics(newTopics);
      setMode('READ');
    }}></Update>
  }

  return (
    <div className="App">
      <Header title="React 기초 학습" onChangeMode={()=>{
        setMode('WELCOME');
      }}></Header>
      <Nav topics={topics} onChangeMode={(_id)=>{
        setMode('READ');
        setId(_id);
      }}></Nav>
      {content}
      <div className="context_control">
        <a href="/create" className="link" onClick={event =>{
          event.preventDefault();
          setMode('CREATE');
        }}>Create</a>
        {contextControl}
      </div>
    </div>
  );
}

export default App;