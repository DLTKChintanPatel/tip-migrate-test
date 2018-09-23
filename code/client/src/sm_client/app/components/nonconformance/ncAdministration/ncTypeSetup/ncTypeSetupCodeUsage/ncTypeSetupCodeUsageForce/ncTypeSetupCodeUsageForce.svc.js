// LINT_TAG 1E9DA2157DD8F31DCB5B8276A51CDF0FDE7167F9DBB7A39BCF00CA2CA28CF8BB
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