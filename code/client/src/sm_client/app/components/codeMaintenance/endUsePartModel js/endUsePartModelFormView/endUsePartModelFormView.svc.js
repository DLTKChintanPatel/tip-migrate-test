// LINT_TAG FE5C926A0791EB8DC7E8703A69D564AFC928B8865053AEDFEF007F0D9C0D1B55
'use strict';

class EndUsePartModelFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new EndUsePartModelFormViewService( dataService );
    }
}

EndUsePartModelFormViewService.factory.$inject = [ 'dataService' ];
export default EndUsePartModelFormViewService;
