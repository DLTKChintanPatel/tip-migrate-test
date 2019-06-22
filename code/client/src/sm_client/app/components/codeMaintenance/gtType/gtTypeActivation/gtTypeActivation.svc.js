// LINT_TAG 93F22401B5931D1DB857CA0AD7FF798A79789009D3EB34C41F7F5DA2974555DC
'use strict';

class gtTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new gtTypeActivationService(dataService);
    }
}

gtTypeActivationService.factory.$inject = ['dataService'];
export default gtTypeActivationService;