// LINT_TAG F47E23936F50F28F2C93386C9BD9080D709BC407024A242A4B923B6AE9B93DF
'use strict';

class ApqProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ApqProcessingService( dataService );
    }
}

ApqProcessingService.factory.$inject = [ 'dataService' ];
export default ApqProcessingService;
