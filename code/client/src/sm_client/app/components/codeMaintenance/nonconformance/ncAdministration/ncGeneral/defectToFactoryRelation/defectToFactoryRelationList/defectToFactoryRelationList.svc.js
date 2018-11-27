// LINT_TAG 7D76BEAA0A4DBBE5BFCB30143E655E75AA0E992C52092AB0430F22E7A0EE2B62
'use strict';
import $log from 'hlog';

class defectToFactoryRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new defectToFactoryRelationListService(dataService);
    }
}

defectToFactoryRelationListService.factory.$inject = ['dataService'];
export default defectToFactoryRelationListService;