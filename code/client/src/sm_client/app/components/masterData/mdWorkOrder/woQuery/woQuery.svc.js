'use strict';

class woQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPreWOQueryData(request) {
        return this.dataService.getPreWOQueryData(request).then(result => result.data);
    }

    getWOQueryResult(request) {
        return this.dataService.getWOQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new woQueryService( dataService );
    }
}

woQueryService.factory.$inject = [ 'dataService' ];
export default woQueryService;
