import React from 'react'
import Section1 from './components/section-1/section1';
import Section2 from './components/section2/Section2';

const App = () => {
  const user = [
    {
      img: 'https://images.unsplash.com/photo-1571365689578-618663443bd7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8',
      intro: '',
      sr:'1',
      color:'royalblue',
      tag: 'Satisfide'
    },
    {
      img: 'https://images.unsplash.com/photo-1599330293148-164c1e10c8c0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMzfHx8ZW58MHx8fHx8',
      intro: '',
      sr:'2',
       color:'lightgreen',
      tag: 'UnderServed'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275668999-f423597ec2a8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ2fHx8ZW58MHx8fHx8',
      intro: '',
      sr:'3',
       color:'lightblue',
      tag: 'UnderBanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275668999-f423597ec2a8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ2fHx8ZW58MHx8fHx8',
      intro: '',
      sr:"4",
       color:'lightpink',
      tag: 'UnderBanked'
    }
  ];


  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App;
