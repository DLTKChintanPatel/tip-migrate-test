// LINT_TAG C5B0E9819DAC7E670486FC64C19B76AAA616D2D22851CDCF242ECD2397E8CF1B
'use strict';

class IndustrialSecurityClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IndustrialSecurityClassificationFormViewService( dataService );
    }
}

IndustrialSecurityClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default IndustrialSecurityClassificationFormViewService;
