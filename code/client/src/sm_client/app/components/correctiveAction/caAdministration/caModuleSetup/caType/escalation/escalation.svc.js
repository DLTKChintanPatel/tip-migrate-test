// LINT_TAG 6F903A72978D3E3C9AE90497F15310B3032F30471F88E970EAF28D5CCB59643B
'use strict';

class EscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EscalationService(dataService);
    }
}

EscalationService.factory.$inject = ['dataService'];
export default EscalationService;