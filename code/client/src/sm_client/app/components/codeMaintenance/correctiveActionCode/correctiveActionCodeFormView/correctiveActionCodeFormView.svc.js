// LINT_TAG A37F7D36E4433DBB05937EF289ADC3603842809BAE30A11E3924AD173B7F3BBC
'use strict';

class correctiveActionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeFormViewService( dataService );
    }
}

correctiveActionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeFormViewService;