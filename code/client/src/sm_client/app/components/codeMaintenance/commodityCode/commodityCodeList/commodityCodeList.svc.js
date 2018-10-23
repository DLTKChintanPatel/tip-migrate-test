// LINT_TAG E778C42FAC5AF8F0B2D9C5ED1E07DC1FD73B66D51EDC801FF9DC9F08BBF33BDD
'use strict';

class commodityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeListService( dataService );
    }
}

commodityCodeListService.factory.$inject = [ 'dataService' ];
export default commodityCodeListService;
