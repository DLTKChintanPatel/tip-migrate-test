// LINT_TAG A9C2BB323A6FC4772ED29D1475B278D55A535A93FE64DB1B545E255A494C5C6B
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
