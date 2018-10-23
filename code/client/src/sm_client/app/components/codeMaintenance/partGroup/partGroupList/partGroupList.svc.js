// LINT_TAG 7E0B8AF44760ECBEACFDEC3CA65FE19C6EB14690079CDB113E6A6C57D463ED1D
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;
