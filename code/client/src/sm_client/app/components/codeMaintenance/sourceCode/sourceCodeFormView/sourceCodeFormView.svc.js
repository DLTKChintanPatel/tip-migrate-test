// LINT_TAG CB95406AB6D9444E1DE0B1913B67C2B27CA8BB23C568FD497EBF1D48B610453D
'use strict';

class SourceCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SourceCodeFormViewService( dataService );
    }
}

SourceCodeFormViewService.factory.$inject = [ 'dataService' ];
export default SourceCodeFormViewService;
