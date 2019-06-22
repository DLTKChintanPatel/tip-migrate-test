// LINT_TAG 4E3BA654F2729C025085DC426690BCD8C720FBD2BCD4B9CA05F7B133D032FF2F
'use strict';

class MachineCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateSpcMachine(params) {
        return this.dataService.deleteOrReactivateSpcMachine(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MachineCodeService( dataService );
    }
}

MachineCodeService.factory.$inject = [ 'dataService' ];
export default MachineCodeService;