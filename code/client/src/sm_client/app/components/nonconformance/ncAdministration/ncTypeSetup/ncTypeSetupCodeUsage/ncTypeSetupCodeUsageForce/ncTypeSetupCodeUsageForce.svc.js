// LINT_TAG B21D48AA46DE43AB60B65638B596CE96E70968D219B87A807C5ED17CA960DCD6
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