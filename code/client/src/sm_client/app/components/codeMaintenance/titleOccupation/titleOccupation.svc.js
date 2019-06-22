// LINT_TAG D38218D7035DC56F14198E29EAF6833752727CEA6A5C0A47F984AB020CDF7E9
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
