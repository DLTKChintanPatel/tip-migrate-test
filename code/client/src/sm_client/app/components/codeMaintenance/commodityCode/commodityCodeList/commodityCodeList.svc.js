// LINT_TAG 1C0271E470EE883B9B6FB9E87B40D6B482573B3A2812C520DFD82C5475922A80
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
