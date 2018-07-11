'use strict';

class woQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFracasIdentifier(request) {
        return this.dataService.getFracasIdentifier(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new woQueryService( dataService );
    }
}

woQueryService.factory.$inject = [ 'dataService' ];
export default woQueryService;
