// LINT_TAG 8C17B6C99E0540FB440B66EF59E030E3DEC155ABB592942F1850E5042EAC5EBF
'use strict';

class gageRRQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getGageRrQueryResult(request){
        return this.dataService.getGageRrQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new gageRRQueryService( dataService );
    }
}

gageRRQueryService.factory.$inject = [ 'dataService' ];
export default gageRRQueryService;
