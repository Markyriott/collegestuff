// Initialize type
type Todo = {
    readonly title: String
    done: boolean
}

// Initialize array of Todos
const todos: Todo[] = [
    { title: 'Laundry', done: false },
    { title: 'Dishes', done: true}
]

// Adds Todo element to todos array
function addTodo(title: string, done: boolean = false): void {
    todos.push({
        title: title,
        done: done
    })
}

// Removes Todo element from todos array
function removeTodo(title: string): void {
    let index: number = -1;
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].title === title) {
            index = i;
        }
    }
    if (index > -1) {
        todos.splice(index, 1);
    }
}

// checks status of specified element in todos array
function todoStatus(todoTitle: String): String {
    for (todo in todos){
        if (todo.title = todoTitle){
            return `Todo ${todoTitle} is ${todo.done ? 'done' : 'not done'}.`;
        }
    }
    return "Todo not found";
}

// prints each element in todos array
const printTodos = () => {
    let out = ''

    for (let i = 0; i < todos.length; i++) {
        const todo = todos[i]

        if (todo !== undefined) {

            if (todo.done) {
                out += '[X] ' + todo.title + '\n'
            } else {
                out += '[ ] ' + todo.title + '\n'
            }
            // out += (todo.done ? '[X]' : '[ ]') + ' ' + todo.title + '\n';
        }
    }

    console.log(out)
}

addTodo('dusting')
addTodo('mopping', true)

printTodos()

console.log("Total Todos: " + todos.length)
