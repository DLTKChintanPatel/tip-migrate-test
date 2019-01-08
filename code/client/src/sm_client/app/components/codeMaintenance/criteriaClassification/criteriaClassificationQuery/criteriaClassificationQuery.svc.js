// LINT_TAG C3A64B45E37FDF2F43783E212372C47C6CCF2270AB9A3843EFE6DA7476E730EA
'use strict';

class CriteriaClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getClassCodeList(params) {
        return this.dataService.getClassCodeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CriteriaClassificationQueryService( dataService );
    }
}

CriteriaClassificationQueryService.factory.$inject = [ 'dataService' ];
export default CriteriaClassificationQueryService;