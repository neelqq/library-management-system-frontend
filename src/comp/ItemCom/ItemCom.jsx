import React from "react";
import BooksData from "./BooksData";
import UserData from "./userHome/userData";
import IR from "./IssueReturn/IR";
import Home from "./Home/Home";

const ItemCom = ({ activeComponent }) => {
    const renderComponent = () => {
        switch (activeComponent) {
            case 'Home':
                return <Home />;
            case 'Books':
                return <BooksData />;
            case 'Members':
                return <UserData />;
            case 'Issue / Return':
                return <IR />;
            default:
                return <Home />;
        }
    };

    return (
        <>
            {renderComponent()}
        </>
    );
}

export default ItemCom;