import React from 'react'
import './Add.css'

const Add = ({ toDo, deleteToDo, checked }) => {
    return (
        <div>

            <div className="list">
                {toDo.map((item) => (
                    <div key={item.id} className="item">
                        <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => checked(item.id)}
                        />
                        <span className={item.completed ? "done" : ""}>{item.text}</span>
                        {item.completed && <span className="marked-label"></span>}
                        <button onClick={() => deleteToDo(item.id)} className="btn">
                            ✖
                        </button>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Add