// LINT_TAG 4F3741C50FA0FE68742640D528F3D0573BCA8D3F6C96CCEC13DD7CDB094AA93E
'use strict';

class partGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupFormViewService( dataService );
    }
}

partGroupFormViewService.factory.$inject = [ 'dataService' ];
export default partGroupFormViewService;
