class  ArrayProvider{
    constructor() {

        this.baseUrl = 'http://localhost:3000';
    this.arraysData = {
        Horror: [
           '+1',
           '0',
           '0',
           '-1',
           '-1',
           '-1',
           '-2',
           '-3',
           '-4',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/e/e9/Skull01.png',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/e/e9/Skull01.png',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/4/49/Cultist01.png',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/2/2c/Tablet01.png',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/a/a5/ElderSign02.png',
            'https://static.wikia.nocookie.net/arkhamhorrorlcg/images/0/0d/Tentacles01.png'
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