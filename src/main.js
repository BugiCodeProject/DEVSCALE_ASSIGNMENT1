const API_URL = "https://v1.appbackend.io/v1/rows/OALLw1TRUEyu"

async function getdata(API_URL) {
  try {
    const res = await fetch(API_URL);
    const data = await res.json()
    return data
  } catch (err) {
    console.log(err)
    return {}

  }
}

async function main() {

  const todos = await getdata(API_URL)

  if (todos.data.length === 0) {
    const info = document.createElement("h1")
    info.textContent = "data not found"
  }

  todos.data.forEach((todo) => {
    const todoContainer = document.createElement("div")
    const namaCointainer = document.createElement("h3")
    const umurContainer = document.createElement("p")

    namaCointainer.textContent = todo.name
    umurContainer.textContent = todo.age
    todoContainer.append(namaCointainer, umurContainer)
    document.body.append(todoContainer)
  })

}

main()

const namaInput = document.getElementById("nama")
const umurInput = document.getElementById("umur")
const SubmitButton = document.getElementById("submit")

SubmitButton.addEventListener("click", async () => {
  const namaValue = namaInput.value
  const umurValue = umurInput.value

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify([{ name: namaValue, age: umurValue }])
  })
  window.location.reload()
})