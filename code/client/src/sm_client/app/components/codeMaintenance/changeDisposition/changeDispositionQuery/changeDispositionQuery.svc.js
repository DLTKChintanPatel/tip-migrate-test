// LINT_TAG 8DD7783CD9EF47D0F3C1EB54363439500321BBD36870D9074FC97C1393D76827
'use strict';

class changeDispositionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChangeDispositionList( params ) {
        return this.dataService.getChangeDispositionList( params ).then(data => data.data);
    }

    static factory ( dataService ) {
        return new changeDispositionQueryService( dataService );
    }
}

changeDispositionQueryService.factory.$inject = [ 'dataService' ];
export default changeDispositionQueryService;