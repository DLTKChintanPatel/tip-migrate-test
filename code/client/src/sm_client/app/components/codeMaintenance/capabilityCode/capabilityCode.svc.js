// LINT_TAG 23E813F19A6E05AE41FD3B12D7A4FDC116F4C13DC84C992F45311975FB679F07
'use strict';

class CapabilityCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CapabilityCodeService( dataService );
    }
}

CapabilityCodeService.factory.$inject = [ 'dataService' ];
export default CapabilityCodeService;