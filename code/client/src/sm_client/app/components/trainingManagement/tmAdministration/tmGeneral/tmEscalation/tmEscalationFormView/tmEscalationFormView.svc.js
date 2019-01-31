// LINT_TAG B32068257332BE9ADCD225FCB35250C5573558E85C73F4E5B842AC56C3163533
'use strict';

class TmEscalationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateTmEscalation(params) {
        return this.dataService.updateTmEscalation(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TmEscalationFormViewService( dataService );
    }
}

TmEscalationFormViewService.factory.$inject = [ 'dataService' ];
export default TmEscalationFormViewService;
