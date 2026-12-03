import { HOURS } from '../site.js'
import Reveal from './Reveal.jsx'
import './Hours.css'

export default function Hours() {
  return (
    <Reveal as="section" className="hours frame" aria-labelledby="hours-title">
      <table className="hours__table">
        <caption id="hours-title" className="visually-hidden">
          Opening hours
        </caption>
        <tbody>
          {HOURS.map(({ day, time }) => (
            <tr key={day}>
              <th scope="row">{day}</th>
              <td>{time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  )
}
