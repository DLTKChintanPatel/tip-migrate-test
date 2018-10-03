// LINT_TAG F9CA0882A078A4734549F081B8ECCA3628E332D980228DFF2FBB98A9A5725289
'use strict';

class workOrderTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeFormViewService( dataService );
    }
}

workOrderTypeFormViewService.factory.$inject = [ 'dataService' ];
export default workOrderTypeFormViewService;
