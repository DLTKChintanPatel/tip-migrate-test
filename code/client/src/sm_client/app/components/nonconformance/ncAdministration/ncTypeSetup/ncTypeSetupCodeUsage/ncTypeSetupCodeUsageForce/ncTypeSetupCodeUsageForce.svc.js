// LINT_TAG D620D7E92D352877A600C60B39C2451B48927C7A5C8C49D2BFD8FE851F836CC4
'use strict';
import $log from 'hlog';

class ncTypeSetupCodeUsageForceService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCauseCodesFromNcType( params ) {
        return this.dataService.getCauseCodesForNcType(params).then(result => result.data);
    }

    findDispositionCodeList( params ) {
        return this.dataService.getDispositionCodesForNcType(params).then(result => result.data);
    }

    findProcessCodeList( params ) {
        return this.dataService.findProcessCodeList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ncTypeSetupCodeUsageForceService(dataService);
    }
}

ncTypeSetupCodeUsageForceService.factory.$inject = ['dataService'];
export default ncTypeSetupCodeUsageForceService;