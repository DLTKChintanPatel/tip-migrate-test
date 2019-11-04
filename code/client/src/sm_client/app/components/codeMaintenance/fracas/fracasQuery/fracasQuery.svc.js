'use strict';

class fracasQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFracasIdentifierList(params) {
        return this.dataService.getgFracasIdentifierList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new fracasQueryService( dataService );
    }
}

fracasQueryService.factory.$inject = [ 'dataService' ];
export default fracasQueryService;