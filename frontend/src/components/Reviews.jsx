import React, { Component } from 'react';

// Patient reviews taken from Dr McKavanagh's Doctify profile
// (https://www.doctify.com/uk/specialist/peter-mckavanagh) on 3 December 2026.
// Reviews are shown verbatim. The overall rating in the header is the
// Doctify rating at the time the reviews were copied; see the profile
// for the live figure.
const reviews = [
    {
        text: 'I have been attending Peter Mc Kavanagh From I started having some heart concerns back in September 2024, more recently I had another health issue which required heart monitoring and diagnosis, Peter looked into the possible Cardiac involvement and as usual he was Professional, Courteous, reassuring and always listened and took account of my concerns or anxieties, his communication was first class.',
        date: 'December 2026'
    },
    {
        text: 'It was over the phone which I found useful. Very thorough and clear advice whilst also listening to the patient.',
        date: 'August 2025'
    },
    {
        text: 'Excellent, very professional, listened to my concerns',
        date: 'August 2025'
    },
    {
        text: 'Went in on an emergency and was treated immediately. Follow up tests given. Happy with service. Released with medication.',
        date: 'July 2025'
    },
    {
        text: 'Great doctor',
        date: 'July 2025'
    },
    {
        text: 'Awesome doctor',
        date: 'June 2025'
    },
    {
        text: 'Excellent engaged throughout the consultation. Explanations and next steps very well defined. Overall a very satisfactory appointment.',
        date: 'April 2025'
    },
    {
        text: 'Dr McKavanagh has such a lovely way about him. Very knowledgeable and put me very much at ease before during and after the procedure. I felt in very safe hands.',
        date: 'April 2025'
    },
    {
        text: 'This was a very pleasant doctor who made me feel relieved with a preliminary diagnoses that just needs some follow up tests. He took time to answer my questions and arranged for some further tests.',
        date: 'April 2025'
    },
    {
        text: 'Informative. Pleasant manner and explained process in detail.',
        date: 'April 2025'
    },
    {
        text: 'Dr McKavanagh listened to my concerns, he went through all options available and whilst reassuring me, he has arranged a treatment plan of which I am happy with.',
        date: 'March 2025'
    },
    {
        text: 'Dr McKavanagh explained the reason for the call in a very friendly and informal manner. He provided me with the information I required and at the same time accepted any additional questions.',
        date: 'March 2025'
    },
    {
        text: 'Dr McKavanagh was very pleasant and welcoming. He took great care in listening to my experience and was able to explain my condition and the options open to me very simply and clearly. I left the session much reassured and clear of what I should do next',
        date: 'March 2025'
    },
    {
        text: 'Very happy with the speed and explanations of my symptoms.',
        date: 'March 2025'
    },
    {
        text: 'All staff were very kind and compassionate.',
        date: 'March 2025'
    },
    {
        text: 'Excellent',
        date: 'February 2025'
    },
    {
        text: 'Excellent care and attention',
        date: 'February 2025'
    },
    {
        text: 'Friendly and professional',
        date: 'February 2025'
    },
    {
        text: 'Very personable. Very knowledgable. Lovely bedside manner.',
        date: 'February 2025'
    }
];

export default class Reviews extends Component {
    render() {
        return (
            <section className="reviews-section">
                <div className="container">
                    <div className="reviews-header">
                        <h2>Patient Reviews</h2>
                        <p className="reviews-rating">
                            <span className="review-stars" aria-label="Rated 4.98 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                            <strong> 4.98 out of 5</strong> from 20 patient reviews on Doctify
                        </p>
                        <p>
                            Read all reviews on <a href="https://www.doctify.com/uk/specialist/peter-mckavanagh" target="_blank" rel="noopener noreferrer">Dr McKavanagh&rsquo;s Doctify profile</a>.
                        </p>
                    </div>
                    <div className="review-grid">
                        {reviews.map((review, index) => (
                            <article className="review-card" key={index}>
                                <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                                <p className="review-meta">Verified patient &middot; {review.date}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        );
    }
}
