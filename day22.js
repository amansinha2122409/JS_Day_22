async function imagefun()
{
    try{
        let resp= await fetch("https://picsum.photos/v2/list?page=1&limit=5%27);")
        let data = await resp.json()
        console.log(data);

        let ele= data[0].download_url
        document.getElementById("output").src=ele
    }
    catch(error)
    {
        console.log(error);
    }
}
imagefun()