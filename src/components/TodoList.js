import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { v4 as uuidv4 } from 'uuid';


// OTHERS
import { useContext, useEffect } from 'react';
import { TodosContext } from '../Context/todosContext';
import { useState } from 'react';

// ICONS
import ListIcon from '@mui/icons-material/List';
import DoneIcon from '@mui/icons-material/Done';
import RemoveDoneIcon from '@mui/icons-material/RemoveDone';

// COMPONENT
import Todo from './Todo';

export default function TodoList() {

    const [titleInput, setTitleInput] = useState("");
    const { todos, setTodos } = useContext(TodosContext)
    const [displayTodosType, setdisplayTodosType] = useState("All")

    const completedTodos = todos.filter((t) => {
        return t.isCompleted
    })

    const nonCompletedTodos = todos.filter((t) => {
        return !t.isCompleted
    })

    let todosToByRenderd = todos;

    if (displayTodosType === "Completed") {
        todosToByRenderd = completedTodos;
    } else if (displayTodosType === "Active") {
        todosToByRenderd = nonCompletedTodos;
    }

    const todosJsx = todosToByRenderd.map((todo) => {
        return (
            <Todo key={todo.id} todo={todo} />
        )
    })

    useEffect(() => {
        const storageTodos = JSON.parse(localStorage.getItem("todos"));
        if (Array.isArray(storageTodos)) {
            setTodos(storageTodos);
        } else {
            setTodos([]); // تأكد أن todos تكون مصفوفة
        }
    }, []);


    function handelAddClick() {

        const newTodo = {
            id: uuidv4(),
            title: titleInput,
            isCompleted: false
        }

        const updatedTodos = [...todos, newTodo]
        setTodos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos))
        setTitleInput("")
    }


    return (
        <>
            <Container maxWidth="sm">
                <Card className='card' sx={{ minWidth: 275, textAlign: "center", maxHeight: "80vh", padding: { xs: "1px", md: "4px" } }} >
                    <CardContent>

                        <Typography variant='h4' sx={{ color: 'text.secondary', fontWeight: "bold", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "5px" }}>
                            <AccessTimeIcon sx={{ marginRight: "5px" }} /> My To-Do List
                        </Typography>
                        <Divider />

                        {/* BUTTONS */}
                        <ToggleButtonGroup
                            exclusive
                            aria-label="text alignment"
                            sx={{ marginTop: "15px", Height: "15px", Width: "40px" }}
                            value={displayTodosType}
                            onChange={(e) => {
                                setdisplayTodosType(e.target.value)
                            }}
                            color='primary'
                        >
                            <ToggleButton value="All" sx={{
                                fontSize: "14px",
                                padding: "4px 8px",
                                minHeight: { xs: "30px", md: "50px" },
                                minWidth: { xs: "10px", md: "80px" }
                            }}>
                                <ListIcon sx={{ marginRight: "5px" }} /> All
                            </ToggleButton>
                            <ToggleButton value="Active" sx={{
                                fontSize: "12px",
                                padding: "4px 8px",
                                minHeight: { xs: "30px", md: "50px" },
                                minWidth: { xs: "10px", md: "80px" }
                            }}>
                                <RemoveDoneIcon sx={{ marginRight: "5px" }} /> Active
                            </ToggleButton>
                            <ToggleButton value="Completed" sx={{
                                fontSize: "12px",
                                padding: "4px 8px",
                                minHeight: { xs: "30px", md: "50px" },
                                minWidth: { xs: "10px", md: "80px" }
                            }}>
                                <DoneIcon sx={{ marginRight: "5px" }} /> Completed
                            </ToggleButton>
                        </ToggleButtonGroup>
                        {/*END BUTTONS */}
                        <div style={{ minHeight: "45vh", maxHeight: "45vh", overflowY: "auto" }}>
                            {/* ALL TODOS */}
                            <Grid>
                                {todosJsx}
                            </Grid>
                            {/* END ALL TODOS */}
                        </div>


                        {/* Add Button */}
                        <Grid container spacing={2} style={{ marginTop: "20px" }} >
                            <Grid size={8} style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }} >
                                <TextField style={{ width: "100%", height: "100%" }} id="outlined-basic" label="Title Of The Task" variant="outlined" value={titleInput} onChange={(event) => {
                                    setTitleInput(event.target.value)
                                }} />
                            </Grid>
                            <Grid size={4} style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }} >
                                <Button sx={{ width: "100%", height: "100%", fontSize: "18px" }} disabled={titleInput.length === 0 ? true : false} variant="contained" onClick={() => {
                                    handelAddClick();
                                }} >Add</Button>
                            </Grid>
                        </Grid>
                        {/* End Add Button */}

                    </CardContent>
                </Card>
            </Container>
        </>
    );
}
