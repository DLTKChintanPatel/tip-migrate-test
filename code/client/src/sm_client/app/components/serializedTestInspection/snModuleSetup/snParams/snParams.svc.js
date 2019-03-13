// LINT_TAG DF1D9380A460BFD9628460A7E887DD073ED7422539A8D4763F66E336D2B843F5
'use strict';

class SnParamsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SnParamsService( dataService );
    }
}

SnParamsService.factory.$inject = [ 'dataService' ];
export default SnParamsService;
