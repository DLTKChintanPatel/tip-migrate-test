// LINT_TAG 87060336F2AE1FE73397E3EC9AD5AD11FD13AC1FC8D879D8DA4CCFFEDA24737F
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