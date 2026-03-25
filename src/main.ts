const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  app.innerHTML = `
    <main>
      <h1>算法练习项目</h1>
      <p>在 src/algorithms 中写算法，在 tests/algorithms 中写测试。</p>
    </main>
  `
}
