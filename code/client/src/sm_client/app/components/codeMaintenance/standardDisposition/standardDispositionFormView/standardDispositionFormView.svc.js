// LINT_TAG 4BF154B3C98A5F007A0168DE8B5F4008F7EBA1E9E00E8B60EF8E85B3D720167D
'use strict';

class standardDispositionFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionFormViewService( dataService );
    }
}

standardDispositionFormViewService.factory.$inject = [ 'dataService' ];
export default standardDispositionFormViewService;