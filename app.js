let content=document.getElementById("content");

const topics={
  react:`
    <h2 style="color: rgb(153, 221, 248);">What is React?</h2>
    <p>React is a JavaScript library used to build user interfaces (UI) for websites.</p>
    <br>
    <h3 style="color: rgb(153, 221, 248);">Key Idea:</h3> 
    <p>React works by breaking a website into small reusable parts called components.</p>
    <strong style="text-decoration: underline rgb(153, 221, 248);">Example components:</strong>
    <ul>
    <li>Navbar</li>
    <li>Button</li>
    <li>Card</li>
    <li>Footer</li>
    </ul>
    <p>These components can be reused anywhere in the website.</p>
    <br>
    <h2 style="color: rgb(153, 221, 248);">Why React is Used:</h2>
    <ul>
    <li>Build fast websites</li>
    <li>Create interactive UI</li>
    <li>Reuse code easily</li>
    <li>Update parts of the page without reloading the whole page.</li>
    </ul>
    <pre><code>
    function App(){
    return 
    &lt;h1&gt;Hello, React!&lt;/h1&gt;
    }
    </code></pre>
    <p>This code creates a simple UI element using React.</p>
  `
  ,
  spa:`
  <h2 style="color: rgb(153, 221, 248);">Spa vs Mpa</h2>
  <table border="8" cellpadding="8">

  <thead>
  <tr>
  <th style="color: rgb(153, 221, 248);">FEATURES</th>
  <th style="color: rgb(153, 221, 248);">SPA (Single Page Application)</th>
  <th style="color: rgb(153, 221, 248);">MPA (Multi-Page Application)</th>
  </tr>
  </thead>
  <tbody>

  <tr>
  <td>Page Load</td>
  <td>Page loads once</td>
  <td>Every click loads a new page</td>
  </tr>

  <tr>
  <td>Speed</td>
  <td>Faster after first load</td>
  <td>Slower because page reloads</td>
  </tr>

  <tr>
  <td>User Experience</td>
  <td>Smooth, app-like experience</td>
  <td>Traditional website experience</td>
  </tr>

  <tr>
  <td>Technology</td>
  <td>React, Angular, Vue</td>
  <td>PHP, Laravel, Django, etc</td>
  </tr>

  <tr>
  <td>SEO</td>
  <td>Harder for SEO</td>
  <td>Better for SEO</td>
  </tr>  
  </tbody>
  </table>

  <br>
  <strong style="color: rgb(153, 221, 248);">SPA:</strong>
  <br>
  <p>Website load → content changes without refresh</p>
  <ul>
  <p style="text-decoration: underline rgb(153, 221, 248);">Example:</p>
  <li>Facebook</li>
  <li>Gmail</li>
  <li>Instagram</li>
  </ul>
  <p>Because the page updates without reloading.</p>

  <br>
  <strong style="color: rgb(153, 221, 248);">MPA:</strong>
  <p>Click link → new page loads</p>
  <ul>
  <p style="text-decoration: underline rgb(153, 221, 248);">Example:</p>
  <li>News websites</li>
  <li>Blog websites</li>
  <li>E-commerce websites</li>
  </ul>
  <p>Every page has a separate HTML page.</p>
  `
  ,
  angular:`
  <h2 style="color: rgb(153, 221, 248);">Angular vs React vs Vue vs Next.js</h2>
  <br>
  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">1. Angular</h3>
  <ul>
  <li>Angular is a full JavaScript framework developed by Google.</li>
  <li>It is used to build large and complex web applications.</li>
  <li>Angular uses TypeScript as its main language.</li>
  <li>It provides many built-in features like routing, forms, and HTTP services.</li>
  <li>It is powerful but harder for beginners to learn.</li>
  </ul>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">2. React</h3>
  <ul>
  <li>React is a JavaScript library developed by Meta (Facebook).</li>
  <li>It is used to build interactive user interfaces.</li>
  <li>React works with components, which makes code reusable.</li>
  <li>It uses a Virtual DOM to make websites fast.</li>
  <li>React is one of the most popular technologies for modern web apps.</li>
  </ul>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">3. Vue.js</h3>
  <ul>
  <li>Vue.js is a progressive JavaScript framework.</li>
  <li>It is easy to learn and beginner friendly.</li>
  <li>Vue combines some features of both Angular and React.</li>
  <li>It provides simple syntax and high performance.</li>
  <li>It is commonly used for small and medium web applications.</li>
  </ul>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">4. Next.js</h3>
  <ul>
  <li>Next.js is a React framework created by Vercel.</li>
  <li>It helps developers build fast and SEO-friendly websites.</li>
  <li>Next.js supports Server-Side Rendering (SSR) and Static Site Generation (SSG).</li>
  <li>It also provides built-in routing and optimization features.</li>
  <li>It is widely used for production and scalable applications.</li>
  </ul>
  <br>

  <strong style="color: rgb(153, 221, 248);">Conclusion :</strong>
  <p>Angular, React, Vue, and Next.js are popular technologies for modern web development.
   Angular is best for large enterprise applications, React is widely used for building user
   interfaces, Vue is easy for beginners, and Next.js is ideal for fast and SEO-friendly React
   applications.</p>
  `
  ,
  library:`
  <h2 style="color: rgb(153, 221, 248);">Library vs Framework</h2>
  <br>
  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">Library :</h3>
  <ul>
  <li>A library is a collection of pre-written code that developers can use to perform specific tasks.</li>
  <li>Developers control the application flow and call the library when they need it.</li>
  <li>Libraries help reduce development time and make coding easier.</li>
  <li>They are usually focused on a specific function.</li>
  </ul>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">Framework :</h3>
  <ul>
  <li>A framework is a complete structure or platform used to build applications.</li>
  <li>It provides a predefined architecture and rules for development.</li>
  <li>In a framework, the framework controls the flow of the application, not the developer.</li>
  <li>It usually includes many built-in tools and features.</li>
  </ul>

  <br>
  <h4 style="color: rgb(153, 221, 248);">Key Difference :</h4>
  <table border="8" cellpadding="8">
  <thead>
  <tr>
  <th style="color: rgb(153, 221, 248);">Library</th>
  <th style="color: rgb(153, 221, 248);">Framework</th>
  </tr>
  </thead>

  <tbody>
  <tr>
  <td>A collection of functions or tools</td>
  <td>A complete structure for building applications</td>
  </tr>

  <tr>
  <td>Developer controls the flow</td>
  <td>Framework controls the flow</td>
  </tr>

  <tr>
  <td>Used for specific tasks</td>
  <td>Used to build entire applications</td>
  </tr>
  </tbody>
  </table>

  <br>
  <strong style="color: rgb(153, 221, 248);">Conclusion :</strong>
  <p>The main difference between a library and a framework is control. In a library,
  the developer controls when and how to use the code. In a framework, the framework
  the application structure and flow.controls</p>
  `
  ,
  dom:`
  <h2 style="color: rgb(153, 221, 248);">DOM vs Virtual DOM</h2>
  <br>
  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">DOM (Document Object Model)</h3>
  <ul>
  <li>DOM is a programming interface for web documents.</li>
  <li>It represents the HTML structure of a web page as a tree of objects.</li>
  <li>JavaScript can use the DOM to read, change, or delete elements on a webpage.</li>
  <li>When changes are made directly to the DOM, the browser may re-render the 
  whole page, which can slow down performance.</li>
  </ul>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">Virtual DOM</h3>
  <ul>
  <li>Virtual DOM is a lightweight copy of the real DOM.</li>
  <li>It is mainly used in modern JavaScript libraries like React.</li>
  <li>Instead of updating the real DOM directly, changes are first made in the Virtual DOM.</li>
  <li>Then it compares the changes and updates only the necessary parts of the real
  DOM, making the application faster.</li>
  </ul>
  <br>

  <h4 style="color: rgb(153, 221, 248);">Key Difference :</h4>

  <table border="8" cellpadding="8">
  <thead>
  <tr>
  <th style="color: rgb(153, 221, 248);">DOM</th>
  <th style="color: rgb(153, 221, 248);">Virtual DOM</th>
  </tr>
  </thead>

  <tbody>
  <tr>
  <td>Real structure of the webpage</td>
  <td>Virtual copy of the real DOM</td>
  </tr>

  <tr>
  <td>Updates are slower</td>
  <td>Updates are faster</td>
  </tr>

  <tr>
  <td>Changes directly affect the page</td>
  <td>Changes are first compared before updating</td>
  </tr>

  <tr>
  <td>Used in traditional JavaScript</td>
  <td>Used in libraries like React</td>
  </tr>
  </tbody>
  </table>

  <strong style="color: rgb(153, 221, 248);">Conclusion :</strong>
  <p>The DOM represents the actual structure of a webpage, while the Virtual DOM is an optimized
  copy used to improve performance.By updating only the necessary parts of the DOM, the Virtual DOM
  helps create faster and more efficient web applications.</p>
  `
  ,
  OneWay:`
  <h2 style="color: rgb(153, 221, 248);">One-Way Data Binding vs Two-Way Data Binding</h2>
  <br>
  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">One-Way Data Binding</h3>

  <ul>
  <li>One-Way Data Binding means data flows in one direction only.</li>
  <li>The data moves from the model to the UI (view).</li>
  <li>If the data changes, the UI updates automatically.</li>
  <li>But changes in the UI do not directly update the model.</li>
  <li>This approach makes applications simpler and easier to debug.</li>
  </ul>
  <p>Example: React mainly uses one-way data binding.</p>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">Two-Way Data Binding</h3>
  <ul>
  <li>Two-Way Data Binding means data flows in two directions.</li>
  <li>The data moves from the model to the UI and from the UI back to the model.</li>
  <li>When the UI changes, the data automatically updates in the model.</li>
  <li>This makes it easier to keep the data and interface synchronized.</li>
  </ul>
  <p>Example: Angular supports two-way data binding.</p>
  <br>


  <h4 style="color: rgb(153, 221, 248);">Key Difference :</h4>
  <table border="8" cellpadding="8">
  <thead>
  <tr>
  <th style="color: rgb(153, 221, 248);">One-Way Data Binding</th>
  <th style="color: rgb(153, 221, 248);">Two-Way Data Binding</th>
  </tr>
  </thead>

  <tbody>
  <tr>
  <td>Data flows in one direction</td>
  <td>Data flows in two directions</td>
  </tr>

  <tr>
  <td>Model → View</td>
  <td>Model ↔ View</td>
  </tr>

  <tr>
  <td>Easier to control and debug</td>
  <td>Automatic synchronization</td>
  </tr>

  <tr>
  <td>Example: React</td>
  <td>Example: Angular</td>
  </tr>
  </tbody>
  </table>
  ` 
  ,
  Jsx:`
  <h2 style="color: rgb(153, 221, 248);">JSX (JavaScript XML)</h2>
  <br>
  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">What is JSX?</h3>
  <ul>
  <li>JSX stands for JavaScript XML.</li>
  <li>It is a syntax extension for JavaScript used mainly in React.</li>
  <li>JSX allows developers to write HTML-like code inside JavaScript.</li>
  <li>The browser cannot read JSX directly, so React converts it into regular JavaScript using a process called transpiling.</li>
  </ul>
  <br>

  <h3 style="color: rgb(153, 221, 248); text-decoration: underline rgb(153, 221, 248);">Features of JSX</h3>
  <ol>
  <li>HTML-like syntax in JS – Makes code more readable.</li>
  <li>Embedding expressions – You can use {} to embed JS variables or expressions in JSX.</li>
  <li>Component-based – JSX works perfectly with React components.</li>
  <li>Safe – React automatically escapes content to prevent XSS attacks.</li>
  </ol>
  `
}

document.querySelectorAll('.topic-btn').forEach((btn)=>{
btn.addEventListener('click',()=>{
  const topicKey= btn.getAttribute("data-topic");
  content.innerHTML=topics[topicKey];
  content.classList.add('fade')
  setTimeout(()=> content.classList.remove('fade'),500)
});
});

document.getElementById("refreshBtn").addEventListener('click',()=>{
  location.reload();
});








