// LINT_TAG F746BBC26ECABA6A5B4C41EE0A5216701333CAF46ECA8F8DA4B1630C494E7728
'use strict';

class repairFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairFormViewService( dataService );
    }
}

repairFormViewService.factory.$inject = [ 'dataService' ];
export default repairFormViewService;
