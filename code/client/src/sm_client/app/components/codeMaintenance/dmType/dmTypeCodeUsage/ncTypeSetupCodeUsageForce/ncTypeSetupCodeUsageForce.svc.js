// LINT_TAG 9888F221E059CEDB0EB883840A219AA494DEA1242AD94BEA95FE472740190F06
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