// LINT_TAG B11CEA694FF4F212C5909415171C2C4F61670433E7812BEBEAECF21BA7B34786
'use strict';

class NcEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcEscalationService( dataService );
    }
}

NcEscalationService.factory.$inject = [ 'dataService' ];
export default NcEscalationService;
