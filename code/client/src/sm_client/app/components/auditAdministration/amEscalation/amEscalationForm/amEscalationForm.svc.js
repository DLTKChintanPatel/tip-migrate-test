// LINT_TAG B02F8411C76F2382B144B914EC29AE403B78D9C6FB9BBDCED44192897AB0B281
'use strict';
import $log from 'hlog';

class AmEscalationFormService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    updateEscalation(request) {
        return this.dataService.updateAmEscalation(request).then(result => result.data);
    }


    static factory(dataService) {
        return new AmEscalationFormService(dataService);
    }
}

AmEscalationFormService.factory.$inject = ['dataService'];

export default AmEscalationFormService;
