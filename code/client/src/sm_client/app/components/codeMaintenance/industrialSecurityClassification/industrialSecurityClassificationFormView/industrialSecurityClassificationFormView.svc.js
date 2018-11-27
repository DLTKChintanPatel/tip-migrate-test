// LINT_TAG C5B0E9819DAC7E670486FC64C19B76AAA616D2D22851CDCF242ECD2397E8CF1B
'use strict';

class industrialSecurityClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new industrialSecurityClassificationFormViewService( dataService );
    }
}

industrialSecurityClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default industrialSecurityClassificationFormViewService;
