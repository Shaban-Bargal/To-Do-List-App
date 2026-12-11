import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import DoneIcon from '@mui/icons-material/Done';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import { useContext, useState } from 'react';
import { TodosContext } from '../Context/todosContext';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import TextField from '@mui/material/TextField';


export default function Todo({ todo }) {

    const { todos, setTodos } = useContext(TodosContext);
    const [showAlert, setShowAlert] = useState(false);
    const [showUpdateAlert, setshowUpdateAlert] = useState(false);
    const [updatedTodo, setupdatedTodo] = useState(todo.title);

    function handelDeleteConfirm() {
        const updatedTodos = todos.filter((t) => {
            return t.id !== todo.id;
        })
        setTodos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos))

    }

    function handelCloseClick() {
        setShowAlert(false)
    }
    function handelUpdateClose() {
        setshowUpdateAlert(false)
    }

    function handelDeleteClick() {
        setShowAlert(true)
    }
    function handelUpdateClick() {
        setshowUpdateAlert(true)
    }

    function handelUpdateConfirm() {
        const updatedTodos = todos.map((t) => {
            if (t.id === todo.id) {
                return { ...todos, title: updatedTodo }
            }

            return t

        })
        setTodos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos))

    }

    function handCheckClick() {
        const updatedTodos = todos.map((t) => {
            if (t.id === todo.id) {
                if (t.isCompleted === false) {
                    t.isCompleted = true
                } else {
                    t.isCompleted = false
                }
            }

            return t
        })

        setTodos(updatedTodos)
        localStorage.setItem("todos", JSON.stringify(updatedTodos))

    }

    return (
        <>
            {/* DELETE MODAL */}
            <Dialog
                onClose={handelCloseClick}
                open={showAlert}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                maxWidth="xs"
                fullWidth

            >
                <DialogTitle id="alert-dialog-title" sx={{ textAlign: "center" }}>
                    <ErrorOutlineIcon style={{ fontSize: "120px", color: "#FCD66B", marginTop: "15px" }} />
                    <Typography variant="h6" component="p">Are You Sure?</Typography>
                </DialogTitle>
                <DialogContent style={{ textAlign: "center" }}>
                    <DialogContentText id="alert-dialog-description">
                        But you will still be able to retrieve this file
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handelCloseClick}>No</Button>
                    <Button autoFocus onClick={handelDeleteConfirm}>Yes</Button>
                </DialogActions>
            </Dialog>
            {/* END  DELETE MODAL */}

            {/* UPDATE BUTTON */}
            <Dialog
                onClose={handelUpdateClose}
                open={showUpdateAlert}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title" sx={{ textAlign: "center" }}>
                    <Typography variant="h6" component="p">Update Task</Typography>
                </DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        name="email"
                        label="Task Title"
                        fullWidth
                        variant="standard"
                        value={updatedTodo}
                        onChange={(e) => {
                            setupdatedTodo(e.target.value);
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handelUpdateClose}>No</Button>
                    <Button autoFocus onClick={handelUpdateConfirm}>Done</Button>
                </DialogActions>
            </Dialog>
            {/* END UPDATE BUTTON */}


            <Card className='to-Do-card' sx={{ minWidth: 275, minHeight: 1, background: todo.isCompleted ? "#8bc34a" : "#283593", color: "white", marginTop: 3 , padding: 1 }}>
                <CardContent>
                    <Grid container spacing={2} justifyContent="space-between" alignItems="center" >
                        <Grid size={9} >
                            <Typography variant='h6' sx={{ textAlign: "left", wordBreak: "break-word", whiteSpace: "pre-wrap", paddingRight: 2, fontSize: { xs: 16, md: 18 } }}>
                                {todo.title}
                            </Typography>
                        </Grid>
                        <Grid size={2} sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginRight: { xs: -1, md: 0 } }} >
                            <IconButton className='iconButton' sx={{ color: todo.isCompleted ? "#white" : "8bc34a", width: { xs: 28, md: 38 }, height: { xs: 28, md: 38 }, background: "white", marginRight: "3px", border: `solid ${todo.isCompleted ? "white" : "#8bc34a"} 3px` }} onClick={() => {
                                handCheckClick();
                            }}>
                                <DoneIcon sx={{ color: "#8bc34a", fontWeight: "bold", fontSize: { xs: 18, md: 18 } }} />
                            </IconButton >
                            <IconButton className='iconButton' sx={{ color: "#1769aa", background: "white", marginRight: "3px", border: "solid #1769aa 3px", width: { xs: 28, md: 38 }, height: { xs: 28, md: 38 } }} onClick={handelUpdateClick}>
                                <EditOutlinedIcon sx={{ fontSize: { xs: 18, md: 18 } }} />
                            </IconButton>
                            <IconButton className='iconButton' sx={{ color: "#b23c17", background: "white", border: "solid #b23c17 3px", width: { xs: 28, md: 38 }, height: { xs: 28, md: 38 } }} onClick={handelDeleteClick}>
                                <DeleteForeverOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    )
}