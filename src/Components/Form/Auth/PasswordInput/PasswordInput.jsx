import basicinput from "./BasicInput/BasicInput";

const PasswordInput = () => ({
    name,
    id,
    ...props})=>{
        return(
            <basicinput
            id={id}
            name={name}
            type="password"
            {...props}
            />
        )
    }
    export default PasswordInput;