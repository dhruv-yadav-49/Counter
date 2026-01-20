import { useState } from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import "./index.css";

export default function Counter() {
    const [count, setCount] = useState(0);

    const updateCount = () => {
        setCount(prev => prev + 1);
    };

    const decrementCount = () => {
        setCount(prev => prev - 1);
    };

    return (
        <div className="container">
        <div className="box">
            <h1>{count}</h1>
        </div>

        <div className="button_collection">
            <Stack spacing={2} direction="row">
            <Button
                variant="contained"
                className="buttons"
                onClick={updateCount}
                type="button"
            >
                +
            </Button>

            <Button
                variant="contained"
                className="button"
                onClick={decrementCount}
                type="button"
            >
                -
            </Button>
            </Stack>
        </div>
        </div>
    );
}
