// Folder "about"+ "contact"
import Link from "next/link";

export default function MainPage()

{

    return(
        <main>
            <h1> 
                Home Page
            </h1>
            <p> This is the Home page </p>
           <Link href={"/contact"}>Go to Cotant Page </Link> 
           <br/>
           <Link href={"/about"}>Go to about Page </Link>
           <br />
           <Link href={"/react-basics"}>Go to React Page </Link>
           <br />
           <Link href={"/courses"}>Go to Course Page </Link>
            <Link href={"/validation"}>Go to Validation Page </Link>


        </main>
    );
}