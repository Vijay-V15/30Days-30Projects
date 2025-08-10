import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js"
import { Pie } from "react-chartjs-2"

ChartJS.register(ArcElement, Tooltip, Legend )

interface Props {
    data:{activity:string, hours:number}[]
}

const TimeChart = ({data}:Props) => {
    const chartData ={
        labels: data.map((d)=> d.activity),
        datasets:[
            {
                label:"Hours",
                data:data.map((d)=> d.hours),
                backgroundColor:[
                    '#FF6384','#A78BFA','#FFCE56' ,'#36A2EB', '#34D399',
                ],
                borderWidth:1,
            }
        ]
    }
  return <Pie data={chartData}/>
}

export default TimeChart