// V1: Add Todo: 
/* click  click button "Add" → 
lấy text từ input → tạo li mới → append vào #list → 
xóa trắng input.*/
const button = document.getElementById("btn");
const input = document.getElementById("input");
const list = document.getElementById("list");
const p = document.getElementById("counter")

const renderAll = document.getElementById("filterAll")
const renderActice = document.getElementById("filterActive")
const renderCompleted = document.getElementById("filterCompleted")
// Load trang, đọc todos từ localStorage, nếu có thì render lại lên danh sách #list
const data = localStorage.getItem("todos");
const todos = data? JSON.parse(data) : [];
todos.forEach(x => {
    const li = document.createElement("li");
    li.textContent = x;
    list.append(li)
})
//1*. Tạo sự kiện click

button.addEventListener("click",function() {
    const text = input.value
    //1. lấy text từ input
    console.log(input.value);
    //2. tạo li mới
        //2.1 tạo li mới
    const li = document.createElement("li")
    li.textContent = input.value
        //2.2 thêm li cùng nội dung
    list.append(li)
    //3. xóa trắng input
    input.value = ""
    //4. Hiển thị todos còn lại
    p.textContent =  ` Số todos còn lại ${counterTodos()} `
    //2* khi click vào li, gạch ngang text, ấn lần nữa thì hết gạch
    li.addEventListener("click",function() {
        //1. gán class .done = toggle
        li.classList.toggle("done");
        p.textContent =  ` Số todos còn lại ${counterTodos()} `
    })

    //3* thêm nút xóa [X] sau mỗi li
        //3.1 tạo nút xóa
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X"
        //3.2 thêm nút xóa sau mỗi li
    li.append(deleteButton)
        deleteButton.addEventListener("click", function() {
            const result = confirm("Bạn có chắc muốn xóa");
            if(result) {
                li.remove()
            }
            
            p.textContent =  ` Số todos còn lại ${counterTodos()} `
            const data = localStorage.getItem("todos");
            const todos = data? JSON.parse(data): [];
            const index = todos.indexOf(text)
            console.log(index);
            todos.splice(index,1)
            localStorage.setItem("todos",JSON.stringify(todos))
            
    })

    //4* LocalStorage
        //4.1 khi add todo - đọc Array cũ ra, push thêm text vào, lưu lại
    const data = localStorage.getItem("todos");
    const todos = data? JSON.parse(data): []
    todos.push(text)
    localStorage.setItem("todos",JSON.stringify(todos))
        //4.2 khi ấn x - xóa luôn li và xóa cả nội dung trong localStorage
})

// Sự kiện hiển thị tất cả Task
renderAll.addEventListener("click",function(){
   Array.from(list.children).forEach(li => {
    li.style.display = ""
   })
   p.textContent =  ` Số todos còn lại ${counterTodos()} `
})

// Sự kiện hiển thị Active
renderActice.addEventListener("click",function() {
    Array.from(list.children).forEach(li => {
        if(li.classList.contains("done")) {
            li.style.display = "none"
        } else {
            li.style.display = ""
        }
        
    })
    p.textContent =  ` Số todos còn lại ${counterTodos()} `
})

// Sự kiện hiển thị Completed
renderCompleted.addEventListener("click",function() {
    Array.from(list.children).forEach(li => {
        if(li.classList.contains("done")) {
            li.style.display = ""
        } else {
            li.style.display = "none"
        }
        
    })
    p.textContent =  ` Số todos còn lại ${counterTodos()} `
})
// V6. đếm số todo còn lại
// bước 1: tạo hàm đếm 
function counterTodos() {
    let count = 0;
    Array.from(list.children).forEach(li => {
        if(!li.classList.contains("done")) {
            count +=1 
        } else {
            count 
        }
        
    })
    return count
}
// bước 2: thêm vào add