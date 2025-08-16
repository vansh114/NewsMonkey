import { Component } from 'react'
import loading from './loarding.gif'

export default class Spinner extends Component {
    render() {
        return (
            // <div className='/* d-flex justify-content-center align-items-center vh-100 */ text-center'>
            <div className='text-center'>
            <img className='my-5' src={loading} alt='Loading'></img>
            </div>
        )
    }
}