// LINT_TAG 6267C201C42FC4CADF41A827C519F8A4501DFB477F5B902805A89980A0D3368
'use strict';

class EndUsePartModelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateEndUsePartModel(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new EndUsePartModelService( dataService );
    }
}

EndUsePartModelService.factory.$inject = [ 'dataService' ];
export default EndUsePartModelService;