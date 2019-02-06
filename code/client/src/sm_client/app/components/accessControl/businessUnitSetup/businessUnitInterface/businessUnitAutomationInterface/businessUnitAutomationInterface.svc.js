// LINT_TAG 9D4C54E9DB6E060221CC8D62EB4B25465DD23AA0ABF53993CE13905AA30231F7
'use strict';

class businessUnitAutomationInterfaceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // getAllbusinessUnitAutomationInterface(){
    //     return this.dataService.getAllbusinessUnitAutomationInterface().then(result => result.data);
    // }

    static factory(dataService) {
        return new businessUnitAutomationInterfaceService(dataService);
    }
}

businessUnitAutomationInterfaceService.factory.$inject = ['dataService'];
export default businessUnitAutomationInterfaceService;