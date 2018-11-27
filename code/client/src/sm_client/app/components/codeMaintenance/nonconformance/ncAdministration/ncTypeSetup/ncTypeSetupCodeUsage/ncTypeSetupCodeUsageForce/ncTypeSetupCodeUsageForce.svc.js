// LINT_TAG CFC18D82D8BDCF4E6879D9C9F0734E42E81A6DEAEEC7DDAC0A617C9EFC903517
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