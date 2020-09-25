// LINT_TAG 1F9F829CFA30E94BA97D256ED8B7E72FE908959959924AFFC92732D82B227960
'use strict';
import $log from 'hlog';

class caClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveCaRecord ( caRecord ) {
        return this.dataService.saveCaIdentification( caRecord ).then( result => result.data );
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaClosure(request) {
        return this.dataService.saveCaClosure(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caClosureService(dataService);
    }
}

caClosureService.factory.$inject = [ 'dataService' ];
export default caClosureService;
