// LINT_TAG EB16490E22505D3DECD846C99FF93BBF25C97CAA26E00CA7843C355B652EF9F4
'use strict';

class productGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupListService( dataService );
    }
}

productGroupListService.factory.$inject = [ 'dataService' ];
export default productGroupListService;
