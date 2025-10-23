import { useState } from "react";
import axios from "axios";
import { LoaderCircle } from "lucide-react"

function App() {

  const [textInput, settextInput]=useState("")
  const [ selectValue , setselectValue ] = useState("")
  const [result , setResult] = useState("")
  const [loading, setLoading ] = useState(false)


  
  const handleTextTranslation = async () => {
    setLoading(true)
    try {
      const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': 'c64604f166mshf2a1364f76cc7d3p16525fjsnf6d111b43e94',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q: `${textInput}` ,
    source: 'en',
    target: `${selectValue}`,
    format: 'text'
  }
};
 const response = await axios.request(options)
 setLoading(false)
  setResult(response.data.data.translations?.[Number(0)].translatedText)

    } catch (error) {
      setLoading(false)
      console.log(error?.data)
    }
  }

  return (
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">
      <div className="flex items-center justify-center flex-col">
        <h1 className=" text-3xl text-zinc-700 font-bold">Text Translator</h1>
        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" 
          onChange={(e)=> settextInput(e.target.value)}></textarea>
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2"
          value={result} readOnly></textarea>
        </div>

        <div>
        <label htmlFor="option">Converted into :</label>
        <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700 outline-none cursor-pointer" 
        onChange={(e) => setselectValue(e.target.value)}>
          <option value="">Select</option>
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
        </select>
      </div>

      <button className="bg-slate-700 text-slate-100 mx-auto w-[500px] py-2 rounded-lg cursor-pointer flex items-center justify-center"
      onClick={handleTextTranslation}>
      {
        loading ? (<LoaderCircle className="animate-spin"/>): "Translate"
      }
      </button>

      </div>

      

    </div>
  )
}

export default App;
