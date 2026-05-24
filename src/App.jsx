import './App.css'

function App() {
  let arr=[
    {name:"Satya",age:22},
    {name:"Pavani",age:23},
    {name:"Nandhu",age:22},
    {name:"Mani",age:22},
  ];
  let result=arr.map((item,ind)=>{
    return(
      <tr key={ind}>
        
          <td>{item.name}</td>
          <td>{item.age}</td>
        
      </tr>
    )
  });

  return (
    <div>
      <h1 className='heading'>Displaying Data in Table</h1>
      <table border='1px'>
        <tr>
          <th>Name</th>
          <th>Age</th>
        </tr>
        
         {result}
        
      </table>

    </div>
  )
}

export default App
