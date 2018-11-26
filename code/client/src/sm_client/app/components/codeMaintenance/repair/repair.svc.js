// LINT_TAG 680C0081AC3669EBD4B859A244F2A5DF63036B175D5D1D160D847362277A75F8
'use strict';

class RepairService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RepairService( dataService );
        }
    
}

RepairService.factory.$inject = [ 'dataService' ];
export default RepairService;
