// LINT_TAG C018C0299573405D73ED5E0C16936A0AACF51C92E60D8255F7BEC00A55C28221
'use strict';

class productGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupFormViewService( dataService );
    }
}

productGroupFormViewService.factory.$inject = [ 'dataService' ];
export default productGroupFormViewService;
