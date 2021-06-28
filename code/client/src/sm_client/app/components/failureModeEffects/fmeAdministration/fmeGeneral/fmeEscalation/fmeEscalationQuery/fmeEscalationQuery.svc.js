// LINT_TAG 369881D876FE42255C52E837518F542E6A2843A4882128CA011BD45F7CA2F2C6
'use strict';
import $log from 'hlog';

class fmeEscalationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getFmeTypeListforCurrentBu(params) {
        return this.dataService.getFmeTypeListforCurrentBu(params).then(result => result.data);
    }

    getFmeListForEscFme(params) {
        return this.dataService.getFmeListForEscFme(params).then(result => result.data);
    }

    static factory (dataService) {
        return new fmeEscalationQueryService(dataService);
    }
}

fmeEscalationQueryService.factory.$inject = [ 'dataService' ];
export default fmeEscalationQueryService;