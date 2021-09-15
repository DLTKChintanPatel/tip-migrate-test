// LINT_TAG 8DD7783CD9EF47D0F3C1EB54363439500321BBD36870D9074FC97C1393D76827
'use strict';

class ChangeClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getChangeClassificationList( params ) {
        return this.dataService.getChangeClassificationList( params ).then(data => data.data);
    }

    static factory ( dataService ) {
        return new ChangeClassificationQueryService( dataService );
    }
}

ChangeClassificationQueryService.factory.$inject = [ 'dataService' ];
export default ChangeClassificationQueryService;