// LINT_TAG DC8B32EFA15148F92CF3E6E59723A7C7EB656E68AF8AFEAF5BFF2FE2F4B81D08
'use strict';
import $log from 'hlog';

class ncTypeSetupApprovalGroupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    ncApprovalGroupByNcTypeList(request) {
        return this.dataService.ncApprovalGroupByNcTypeList(request).then(result => result.data);
    }

    createUpdateDeleteNcApproval(request) {
        return this.dataService.createUpdateDeleteNcApproval(request).then(result => result.data);
    }

    getDispositionCodeListForNcType(request) {
        return this.dataService.getDispositionCodeListForNcType(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupApprovalGroupService(dataService);
    }
}

ncTypeSetupApprovalGroupService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupApprovalGroupService;