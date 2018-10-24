// LINT_TAG BD0CB63C6E1FC81ED6AF98182A6A799D943934C0A2FCA5186D93596F84832F98
'use strict';

class locationCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeQueryService( dataService );
    }
}

locationCodeQueryService.factory.$inject = [ 'dataService' ];
export default locationCodeQueryService;
