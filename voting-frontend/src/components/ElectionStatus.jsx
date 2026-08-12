function ElectionStatus({ status }) {
    return (
        <h3>
            Election Status :
            {
    status[0] ? status[1] ? " Ended" : " Running" : " Not Started"

            }

        </h3>

    );

}

export default ElectionStatus;