import Work from '@/Components/Work'
import Topbar from '@/Mini-Conmponents/Topbar'
import About from '@/Mini-Conmponents/About'

export default function Space(){

    return(
        <div >
            <Topbar />
            <Work/>
            <About id='about'/>
        </div>
    )
}