// LINT_TAG A56CD967A6BD5462CAFB4F054C67542CF036C4F8BC2683CEB9821F9D1E285259
'use strict';

class repairOrderFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderFormViewService( dataService );
    }
}

repairOrderFormViewService.factory.$inject = [ 'dataService' ];
export default repairOrderFormViewService;