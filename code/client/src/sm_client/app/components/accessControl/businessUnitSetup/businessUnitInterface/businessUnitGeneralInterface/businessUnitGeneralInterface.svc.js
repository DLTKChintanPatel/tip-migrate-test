// LINT_TAG 9D4C54E9DB6E060221CC8D62EB4B25465DD23AA0ABF53993CE13905AA30231F7
'use strict';

class businessUnitGeneralInterfaceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllbusinessUnitGeneralInterface(){
    //     return this.dataService.getAllbusinessUnitGeneralInterface().then(result => result.data);
    // }

    static factory(dataService) {
        return new businessUnitGeneralInterfaceService(dataService);
    }
}

businessUnitGeneralInterfaceService.factory.$inject = ['dataService'];
export default businessUnitGeneralInterfaceService;