// LINT_TAG ECF4BB25A8C5461F2B99B491398F24B3E3EED58FA567B5A967317ED078F847AF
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