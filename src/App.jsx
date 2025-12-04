import { Routes, Route } from 'react-router-dom';
import { initRoute } from './router/index'
import { defaultLayout } from './Component';
import { Fragment } from 'react';

function App() {

  return (
      <Routes>
        {initRoute.map((data,index) => {
          let Layout = defaultLayout;         
          const Page = data.element;
          if(data.layout){
            Layout = Route.layout
          }
          else if (data.layout === null){
            Layout = Fragment;
          }
          return <Route key={index} path={data.path} 
            element={<Layout>
              <Page/>
            </Layout>} />
        })}
      </Routes>
  )
}

export default App
