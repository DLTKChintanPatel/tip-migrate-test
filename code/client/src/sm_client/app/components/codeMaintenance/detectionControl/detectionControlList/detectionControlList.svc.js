// LINT_TAG B6D87DB89F4899EF04AB83CD8CC9A862C58A3D690C355D533748E4454C6887F9
'use strict';

class detectionControlListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new detectionControlListService( dataService );
    }
}

detectionControlListService.factory.$inject = [ 'dataService' ];
export default detectionControlListService;