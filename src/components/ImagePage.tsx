import DummyImg1 from '../assets/images/invention.jpg';
import DummyImg2 from '../assets/images/world.jpg';
import {DatePicker} from "@heroui/date-picker";

export default function ImagePage() {
    return (
        <>
            <h1 className='font-semibold text-2xl'>Image Page</h1>
            <p className='mt-4'>This is a placeholder image.</p>
            <img src={DummyImg1} alt="Invention" />
            <img src={DummyImg2} alt="World" />
            <DatePicker className="max-w-[284px]" label="Birth date" />
        </>
    )
}
