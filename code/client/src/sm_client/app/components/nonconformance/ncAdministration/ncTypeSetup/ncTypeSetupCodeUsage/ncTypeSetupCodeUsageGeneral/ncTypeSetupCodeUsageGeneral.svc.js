// LINT_TAG A8F872E236BC63B6D87F8282DA479352DCA1DFE83B2555DE6AFE7E1D33E9D8AC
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