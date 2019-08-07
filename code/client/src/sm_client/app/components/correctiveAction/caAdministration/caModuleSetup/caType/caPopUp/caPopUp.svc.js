// LINT_TAG 861D74A764D8BF4375E88A29D76A8A01454E32250C68783A77DCDA20D1F17D8
'use strict';

class CaPopUpService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaPopUpService(dataService);
    }
}

CaPopUpService.factory.$inject = [ 'dataService' ];
export default CaPopUpService;