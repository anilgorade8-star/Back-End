
import figlet from "figlet";

async function doStuff() {
    const text = await figlet.text("anil");
    console.log(text);
}

doStuff();
