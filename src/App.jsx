import React, { useEffect, useState } from 'react';
import { Routes, Route } from "react-router";
import Questions from './component/Questions';
import Header from './Header';
import Categories from './component/category/Categories';
import AddCategory from './component/category/AddCategory';
function App() {

  return (
    <div>
      <Header />
      <div className='px-10 pt-10'>
      <Routes>
        <Route path="/" element={<Questions />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/add-category" element={<AddCategory />} />


      </Routes>
      </div>
    </div>

  );
}

export default App;

