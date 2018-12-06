// LINT_TAG 94C19548F3C4224FD4B5CD97151F1DE15CE292395FA5C2ED50E6E6095CCF8C1
'use strict';

class MachineCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateSpcMachine(params) {
        return this.dataService.saveOrUpdateSpcMachine(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new MachineCodeFormViewService( dataService );
    }
}

MachineCodeFormViewService.factory.$inject = [ 'dataService' ];
export default MachineCodeFormViewService;
