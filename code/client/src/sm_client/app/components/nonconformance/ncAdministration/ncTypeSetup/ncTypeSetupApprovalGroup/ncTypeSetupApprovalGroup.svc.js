// LINT_TAG F93FA714689E0EF9B645B1FD9D06689ABAF2F99DFF1B6E7B190B0E8783376F49
'use strict';
import $log from 'hlog';

class ncTypeSetupApprovalGroupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    ncApprovalGroupByNcTypeList(request){
        return this.dataService.ncApprovalGroupByNcTypeList(request).then(result => result.data);
    }

    createUpdateDeleteNcApproval(request){
        return this.dataService.createUpdateDeleteNcApproval(request).then(result => result.data);
    }

    getDispositionCodeListForNcType(request){
        return this.dataService.getDispositionCodeListForNcType(request).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupApprovalGroupService(dataService);
    }
}

ncTypeSetupApprovalGroupService.factory.$inject = ['dataService'];
export default ncTypeSetupApprovalGroupService;