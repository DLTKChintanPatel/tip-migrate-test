// LINT_TAG 280D3B1ECB2CDAEA503E1D8E7342D97A07E6E57B9C5564051CE3D3C0C552BEA4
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