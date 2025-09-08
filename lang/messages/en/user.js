//This class includes the message container for the messages that 
//pop up; there is a switch case used to assign the condition.

export const MSG_LABEL = "How many buttons to create?";
export const MSG_SUCCESS = "Excellent memory!";
export const MSG_FAIL = "Wrong order!";
export const MSG_INVALID_INPUT = "Please enter a number between 3 and 7.";

function showMessage(MessageType){
    let modalMessage="";
    let modalLabel="";

    switch (messageType){
        case "success":
            modalLabel="success"
            modalMessage = MSG_SUCCESS;
            break;
        case "fail":
            modelLabel="fail"
            modalMessage = MSG_FAIL;
            break;
        case "messageLabel":
            modalLabel="messageLabel"
            modalMessage=MSG_LABEL
            break;
        case "invalidInput":
                modalLabel="invalidInput"
                modalMessage=MSG_INVALID_INPUT;
                break;

    }
}

