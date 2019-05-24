// LINT_TAG 5B14B945F2D31C038B7F1DC461F6A8BF5D718EF0E3611DD4220725AF4C742FB2
'use strict';

class EscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EscalationService(dataService);
    }
}

EscalationService.factory.$inject = [ 'dataService' ];
export default EscalationService;