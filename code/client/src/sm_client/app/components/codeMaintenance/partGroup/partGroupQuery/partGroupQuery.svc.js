// LINT_TAG 8888C78375EE349056B167574526AB9B4E233C3DE80BC52C14F854AA37FA8682
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
