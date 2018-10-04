// LINT_TAG 76CFDBF1FBC1FE93EDCE26EB434A7EBA4ED34ABC115260CA9C9BCA10BF927234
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
