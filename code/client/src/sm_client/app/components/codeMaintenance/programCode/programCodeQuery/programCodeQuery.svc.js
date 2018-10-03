// LINT_TAG 6F143B9A6C860EBC84AC61563959556687E9F21327861892BBFAA69B0A5319AD
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;