// LINT_TAG 663F19C6539ECEB7B0EC47E80726F74F994F541B12C6E8FDA7F2A40599A2F7DF
'use strict';

class ChEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChEscalationService( dataService );
    }
}

ChEscalationService.factory.$inject = [ 'dataService' ];
export default ChEscalationService;