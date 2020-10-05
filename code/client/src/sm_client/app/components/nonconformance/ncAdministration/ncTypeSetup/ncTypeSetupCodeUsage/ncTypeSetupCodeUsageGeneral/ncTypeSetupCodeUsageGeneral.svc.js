// LINT_TAG 664C003F5B39B5CB8452B6F4805C3FD5B775E930C394337C55A62994C7D77852
'use strict';
import $log from 'hlog';

class ncTypeSetupIntegrationTypeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getStandardDispositionList(request) {
        return this.dataService.getStandardDispositionList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncTypeSetupIntegrationTypeService(dataService);
    }
}

ncTypeSetupIntegrationTypeService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupIntegrationTypeService;