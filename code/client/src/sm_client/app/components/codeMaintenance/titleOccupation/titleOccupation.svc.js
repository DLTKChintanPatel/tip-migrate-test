// LINT_TAG 924633871284A2372BE3B9E1990AE930568543B45AE8D1AE772C3D2E77A3A5CE
'use strict';

class TitleOccupationService{
    constructor(dataService){
        this.dataService = dataService;
    }

    static factory(dataService){
        return new TitleOccupationService(dataService);
    }
}

TitleOccupationService.factory.$inject = ['dataService'];
export default TitleOccupationService;
