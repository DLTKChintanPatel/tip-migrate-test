// LINT_TAG D41BD9E6BAD9E601348DEB181A2A5C3A9A454220A19DF34FA70BCDD9BEFFBA51
'use strict';

class exportLicenseListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new exportLicenseListService( dataService );
    }
}

exportLicenseListService.factory.$inject = [ 'dataService' ];
export default exportLicenseListService;
