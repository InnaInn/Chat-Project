
import plus1Img from '../../img/plus1Img.png';
import zeroImg from '../../img/zeroImg.png';
import minus1Img from '../../img/minus1Img.png';
import minus2Img from '../../img/minus2Img.png';
import minus3Img from '../../img/minus3Img.png';
import minus4Img from '../../img/minus4Img.png';
import skullImg from '../../img/skullImg.png';
import tentaclesImg from '../../img/tentaclesImg.png';
import starImg from '../../img/starImg.png';
import tabletImg from '../../img/tabletImg.png';
import hoodImg from '../../img/hood.png';


class ArrayProvider {
    constructor() {

        this.baseUrl = 'http://localhost:3000';
        this.arraysData = {
            Horror: [
                plus1Img,     
                zeroImg,     
                zeroImg,     
                minus1Img,    
                minus1Img,    
                minus1Img,    
                minus2Img,    
                minus3Img,    
                minus4Img,    
                skullImg,
                skullImg,
                hoodImg,
                tabletImg,
                starImg,
                tentaclesImg 
            ],


        }
    }

    getArrayByKey = (key) => {
        return this.arraysData[key] || [];
    };

    createImageArray(imageNames, folder = 'images') {
        return imageNames.map(name => this.getImagePath(name, folder));
    };

    isLocalImage(path) {
        return path &&
            (path.startsWith('/images/') ||
                path.startsWith(this.basePath) ||
                path.includes('.jpg') ||
                path.includes('.png') ||
                path.includes('.jpeg') ||
                path.includes('.gif') ||
                path.includes('.svg'));
    };
};

const arrayProvider = new ArrayProvider();

export default arrayProvider;