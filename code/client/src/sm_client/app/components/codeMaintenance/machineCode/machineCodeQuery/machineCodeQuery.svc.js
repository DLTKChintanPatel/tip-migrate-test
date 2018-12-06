// LINT_TAG 1E7870236FB0746FD6E2D249B498A4A82BE283D8D81C18E962E6C588395AFE44
'use strict';

class MachineCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    listSpcMachines(params) {
        return this.dataService.listSpcMachines(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new MachineCodeQueryService( dataService );
    }
}

MachineCodeQueryService.factory.$inject = [ 'dataService' ];
export default MachineCodeQueryService;