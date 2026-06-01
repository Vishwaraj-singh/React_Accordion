import FAQ from "../Api/Faq.json"
import { useEffect, useState } from "react";
import { Faq } from "./Faq";
export const Accordian = () => {

	const [data, setdata] = useState([]);
	const [isActive, SetisActive] = useState(false);

	useEffect(() => {
		setdata(FAQ)
	}, [])
	const handelbtn = (id) => {
		SetisActive((prev) => (prev === id ? false : id));
	}

	return (
		<>
			<section className="main">
				<h1 className="Heading">FAQ</h1>

				<ul>
					{
						data.map((currElem) => {
							return <Faq
								key={currElem.id}
								currData={currElem}
								isActive={isActive === currElem.id}
								toggle={() => handelbtn(currElem.id)} />
						})
					}

				</ul>
			</section>
		</>)
}