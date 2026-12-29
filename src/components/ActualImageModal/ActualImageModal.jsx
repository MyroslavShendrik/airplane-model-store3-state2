import React, { Component } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
//? Додавання плагінів Yet Another React Lightbox
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/plugins/counter.css";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/captions.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import notAvaible from "./notAvaible.jpg"
console.log(":notAvaible",notAvaible)
import css from "./ActualImageModal.module.css"

export class ActualImageModal extends Component {
    state = {
        open: false, //! керування відкриттям та закриттям галереї
        index: 0 //! індекс зображення, з якого відкриваємо галерею
    };

    //! Обробник кліка по зображенню
    openLightbox = (i) => {
        this.setState({
            open: true,
            index: i
        });
    };

    //! Обробник закриття галереї
    closeLightbox = () => {
        this.setState({
            open: false
        });
    };



    render() {
        const { images, nameBrief, imagesFull, nameFull, description } = this.props;
        const { open, index } = this.state;
        if(!images?.length){
            return (
                <div className={css.actualImageBox}>
                    <img src={notAvaible} alt =" Немає у наявності. Скоро буде " width="100%" />
                    </div>
            )
        }
        //! Масив об'єктів зображень для Lightbox
        // console.log("imagesFull:", imagesFull);
        // const slides = images.map((src) => ({ src }));
        //? Для плагіна Captions і Share
        const slides = imagesFull.map((src) => ({
            src,
            title: nameFull,
            description: description,
            // share: { url: src, title: nameBrief }, //? для плагіна  Share
            //! Приклад ретинізації зображень з можливістю автоматичного перемикання роздільної здатності
            // srcSet: [
            //   { src: "/image1x320.jpg", width: 320, height: 213 },
            //   { src: "/image1x640.jpg", width: 640, height: 427 },
            //   { src: "/image1x1200.jpg", width: 1200, height: 800 },
            //   { src: "/image1x2048.jpg", width: 2048, height: 1365 },
            //   { src: "/image1x3840.jpg", width: 3840, height: 2560 },
            // ],
        }));

        return (
            <div className={css.actualImageBox}>
                {images.map((image, index) => (
                    <img
                        className={css.actualImage}
                        key={index}
                        src={image}
                        alt={nameBrief}
                        //! Обробник onClick запам'ятовує індекс фотографії на яку натиснув користувач
                        onClick={() => this.openLightbox(index)}
                    />
                ))}
                {/*//! Lightbox */}
                <Lightbox
                    open={open}
                    close={this.closeLightbox}
                    slides={slides}
                    index={index}
                    //! ЗНАЧЕННЯ ОСНОВНИХ ВЛАСТИВОСТЕЙ Lightbox:
                    //! open - Відкрито або закрито галерею
                    //! close - Функція закриття галереї
                    //! slides - Масив об'єктів з зображеннями для перегляду
                    //! index - ндекс фотографії, з якої починається перегляд
                    //? Додавання популярних плагінів: Fullscreen
                    plugins={[Fullscreen, Zoom, Download, Slideshow, Counter, Captions , Thumbnails ]}
                    captions={{
                        showToggle: true,
                        descriptionTextAlign: "center",
                        descriptionMaxLines: 3
                    }}

                    thumbnails={{
                        position: "bottom",
                        width: 120,
                        height: 80,
                        border: 1,
                        borderRadius: 4,
                        padding: 4,
                        gap: 16,
                        imageFit: "contain",
                        vignette: true,
                        hidden: false,
                        showToggle: true
                    }}

                    counter={{
                        container: {
                            style: {
                                top: "6vh",
                                bottom: "unset",
                                left: "4vw",
                                fontSize: "1.25em",
                                fontWeight: 900,
                                color: "red",
                            }
                        }

                    }}

                />

            </div>)
    }
};

