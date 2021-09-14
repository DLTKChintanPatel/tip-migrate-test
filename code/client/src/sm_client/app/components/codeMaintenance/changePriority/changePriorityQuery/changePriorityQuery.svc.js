// LINT_TAG 8DD7783CD9EF47D0F3C1EB54363439500321BBD36870D9074FC97C1393D76827
'use strict';

class ChangePriorityQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChangePriorityList( params ) {
        return this.dataService.getChangePriorityList( params ).then(data => data.data);
    }

    static factory ( dataService ) {
        return new ChangePriorityQueryService( dataService );
    }
}

ChangePriorityQueryService.factory.$inject = [ 'dataService' ];
export default ChangePriorityQueryService;