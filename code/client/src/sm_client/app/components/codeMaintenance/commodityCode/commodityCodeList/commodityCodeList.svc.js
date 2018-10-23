// LINT_TAG 5781F644383E8436AAA3B4829A2125DD98BF45EC798A801EE7ECE981D028B9E1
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
