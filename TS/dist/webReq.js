// import axios = require("axios")
import axios from "axios";
const fetchdata = async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/todo/1");
        console.log("Todo", response.data);
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            console.log("Axios erro", error.message);
            if (error.response) {
                console.log(error.response.status);
            }
        }
    }
};
//# sourceMappingURL=webReq.js.map