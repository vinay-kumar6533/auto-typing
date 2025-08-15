let str="The quick brown fox jumps right over a lazy dog."
let index=0;
let x;
function typing()
{
    if(index<str.length)
    {
        document.getElementById("text").innerHTML+=str.charAt(index);
        index++;
    }
}
function start()
{
    x=setInterval("typing()",100);
}
function reset()
{
    index=0;
    document.getElementById("text").innerHTML="";
}
function stop()
{
    clearInterval(x);
}