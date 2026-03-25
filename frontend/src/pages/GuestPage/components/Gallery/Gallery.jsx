import styles from './Gallery.module.css';
import poster from '../../../../assets/Image/Poster.png'
import GuestGallery from '../../../../data/GuestGallery.js'
import { useEffect, useMemo, useState } from 'react';

const Gallery = () => {

    const [index, setIndex] = useState(1);
    const [isTransition,setIsTransition] = useState(true);
    const getGalleryItems = useMemo(() => GuestGallery(poster), []) ;

    const extended = useMemo(() => [
        getGalleryItems[getGalleryItems.length - 1],
        ...getGalleryItems,
        getGalleryItems[0],
    ], [getGalleryItems]);

    const handleTransitionEnd = () => {
        if (index === extended.length - 1) {
            setIsTransition(false);
            requestAnimationFrame(() => {
                setIndex(1);
            });
        }
        if(index === 0) {
            setIsTransition(false);
            requestAnimationFrame(() => {
                setIndex(extended.length - 2);
            })
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setIsTransition(true);
            setIndex((prev) => {
                if (prev >= extended.length -2){
                    return prev + 1;
                }
                return prev + 1;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [extended.length]);

    useEffect(() => {
        if(index >= extended.length) {
            setIndex(1)
        }
    }, [index, extended.length])
    
    return(
        <div className={styles.gallery}>
            <div className={styles.viewport}>
                <div 
                    className={`${styles.track} ${!isTransition ? styles.noTransition : ''}`}
                    style={{
                        transform: `translateX(-${index * 100}%)`,
                    }}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {extended.map((item, id) => (
                        <div className={styles.slide} key={id}>
                            <img src={item.image} alt="" />
                            <p className={styles.caption}>{item.caption}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Gallery;