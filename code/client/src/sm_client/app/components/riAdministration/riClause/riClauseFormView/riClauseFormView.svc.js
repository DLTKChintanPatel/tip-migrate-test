// LINT_TAG 60A10BB291B79291CE820AE2F604AFAE09D9C17BD3CB85E3D19458BD477F945
'use strict';

class RiClauseFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateClauseCode(params) {
        return this.dataService.saveOrUpdateClauseCode(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiClauseFormViewService( dataService );
    }
}

RiClauseFormViewService.factory.$inject = [ 'dataService' ];
export default RiClauseFormViewService;
