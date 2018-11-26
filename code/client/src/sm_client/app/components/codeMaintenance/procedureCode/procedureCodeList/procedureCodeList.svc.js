// LINT_TAG 548C1040A4E46E9057D41E8929905154B8A285E895A545A9044B6413A46006B3
'use strict';

class procedureCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeListService( dataService );
    }
}

procedureCodeListService.factory.$inject = [ 'dataService' ];
export default procedureCodeListService;
