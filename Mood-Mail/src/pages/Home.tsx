import MoodInput from "@/components/ui/MoodInput"
import MoodOutput from "@/components/ui/MoodOutput";
import { useState } from "react";


const Home = () => {

    const [mood, setMood] = useState("");
    const [subject, setSubject] = useState("");
    const [footer, setFooter] = useState("");
    const [generated, setGenerated] = useState(false);

    const handleGenerate =() => {
        const lowerMood = mood.toLowerCase();

        if(lowerMood.includes("happy")){
            setSubject("Feeling Great Today!!!");
            setFooter("Awesome");
        }else if(lowerMood.includes("sad")){
            setSubject("Just Another Tough Day");
            setFooter("Sending Hugs");
        }else if(lowerMood.includes("angry")){
            setSubject("Need to Cool Off..");
            setFooter("Take a Deep Breathe");
        }else {
            setSubject("Update the Mood");
            setFooter("Catch you Later!");
        }  
        
        setGenerated(true)

    }    

    const handleReset=() =>{
        setMood("");
        setSubject("");
        setFooter("");
        setGenerated(false);
    }

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800'>MoodMail Generator</h2>

        {!generated ? (
            <MoodInput mood={mood} setMood={setMood}
        onGenerate={handleGenerate}
        disabled={generated}
        />
        ): (
            <MoodOutput subject={subject} footer={footer} 
        onReset={handleReset} /> 
        )}

           
    </div>
  )
}

export default Home