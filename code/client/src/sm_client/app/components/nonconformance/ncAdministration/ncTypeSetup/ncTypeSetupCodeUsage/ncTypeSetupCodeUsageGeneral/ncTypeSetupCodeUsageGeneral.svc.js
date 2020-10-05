// LINT_TAG 652A011232A6EC9E29BA9DAAB98B5072903F65F8926472F75696E7D3DF6E8587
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