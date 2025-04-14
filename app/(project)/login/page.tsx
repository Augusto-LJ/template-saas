import { handleAuth } from "@/app/actions/handle.auth";

export default function Login(){
    return (
    <div>
        <h1>Login</h1>
        <form action={handleAuth}>
            <button type="submit" className="border rounded-md px-2 cursor-pointer">Signin with Google</button>
        </form>
    </div>
    )
        
}