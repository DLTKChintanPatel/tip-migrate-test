// LINT_TAG 2A45FA50381E5B6B8D410C9A9CE08F69517C33C862953F7A3D5570F83BF0093B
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