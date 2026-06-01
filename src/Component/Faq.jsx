import { useState } from "react"

export const Faq = ({ currData, toggle, isActive }) => {

	const { question, answer } = currData


	return (
		<>
			<li>
				<div className="faq-grid">
					<p className="question">
						{question}
					</p>
					<button onClick={toggle} className={isActive ? "close-btn" : " "} >{isActive ? "Close" : "Show"}</button>
				</div>
				<p className="answer">{isActive && answer}</p>
			</li>

		</>
	)
}