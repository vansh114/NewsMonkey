import React, { Component } from 'react'

export class NewsItem extends Component {
    render() {
        let { title, description, imageUrl, newsUrl, author, date, source } = this.props;
        return (
            <div className="container">
                <div className='my-3'>
                    <div className="card" style={{ height: '500px', overflow: 'hidden' }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            position: 'absolute',
                            right: '0',
                            zIndex: '1'
                        }}>
                            <span className="badge rounded-pill bg-danger">{source}</span>
                        </div>

                        <img src={imageUrl ? imageUrl : "https://media.istockphoto.com/id/1322460095/video/breaking-news-template-intro-for-tv-broadcast-news-show-program-with-3d-breaking-news-text.jpg?s=640x640&k=20&c=2JOrDbeCGWefRV1-5BBfDLGLOORWCPuBExA-ACeb-Zg="} className="card-img-top" alt="..." style={{ height: '200px', objectFit: 'cover' }} />

                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title" style={{ height: '50px', overflow: 'hidden' }}>{title}</h5>
                            <p className="card-text" style={{ height: '100px', overflow: 'hidden' }}>{description}</p>
                            <p className="card-text"><small className="text-body-dark">By <strong>{author ? author : "Unknown"}</strong> on <strong>{new Date(date).toGMTString()}</strong></small></p>
                            <a rel="noreferrer" href={newsUrl} target='_blank' className="btn btn-sm btn-dark mt-auto">Read More</a>
                        </div>
                    </div>
                </div >
            </div>
        )
    }
}

export default NewsItem