// LINT_TAG F93FA714689E0EF9B645B1FD9D06689ABAF2F99DFF1B6E7B190B0E8783376F49
'use strict';
import $log from 'hlog';

class dmTypeApprovalGroupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    dmApprovalGroupByDMTypeList(request){
        return this.dataService.dmApprovalGroupByDMTypeList(request).then(result => result.data);
    }

    createUpdateDeleteDMApproval(request){
        return this.dataService.createUpdateDeleteDMApproval(request).then(result => result.data);
    }

    getDispositionCodeListForDMType(request){
        return this.dataService.getDispositionCodeListForDMType(request).then(result => result.data);
    }

    static factory (dataService) {
        return new dmTypeApprovalGroupService(dataService);
    }
}

dmTypeApprovalGroupService.factory.$inject = ['dataService'];
export default dmTypeApprovalGroupService;