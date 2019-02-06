// LINT_TAG 9D4C54E9DB6E060221CC8D62EB4B25465DD23AA0ABF53993CE13905AA30231F7
'use strict';

class businessUnitInterfaceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllbusinessUnitInterface(){
    //     return this.dataService.getAllbusinessUnitInterface().then(result => result.data);
    // }

    static factory(dataService) {
        return new businessUnitInterfaceService(dataService);
    }
}

businessUnitInterfaceService.factory.$inject = ['dataService'];
export default businessUnitInterfaceService;