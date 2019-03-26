// LINT_TAG BC93A5833BD140FDDA6EAAEE86FB263B48EAE3F9755BF1EDD87F5B827891E933
'use strict';

class internalCustSerialNumRelQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getInternalCustSerialNumRelQueryResultList(request){
        return this.dataService.getInternalCustSerialNumRelQueryResultList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new internalCustSerialNumRelQueryService( dataService );
    }
}

internalCustSerialNumRelQueryService.factory.$inject = [ 'dataService' ];
export default internalCustSerialNumRelQueryService;
