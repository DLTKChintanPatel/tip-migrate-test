// LINT_TAG EA900244A329EE85208A2ECE0A079DA149EE3C3910FD80DDF306ACF45B37D988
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