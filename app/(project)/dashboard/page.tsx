import { auth } from "@/app/lib/auth"
import { handleAuth } from "@/app/actions/handle.auth";
import { redirect } from "next/navigation"
import Link from "next/link";

export default async function Dashboard(){
    const session = await auth();

    if (!session)
        redirect("/login");

    return (
        <div>
            Protected Dashboard
            <p>{session?.user?.email ?? "Usuário não está logado"}</p>
            {session?.user?.email && (
                <form action={handleAuth}>
                    <button type="submit" className="border rounded-md px-2 cursor-pointer">Logout</button>
                </form>
            )}
            <Link href="/pagamentos">Pagamentos</Link>
        </div>

    )
}