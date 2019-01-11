// LINT_TAG F9A1C74C6CF2499DEE3555E5DD11F4BC96B7F8FBFCE30B7D516BF159D93C41FE
'use strict';

class StandardTextQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getStandardTextList(params) {
        return this.dataService.getStandardTextList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new StandardTextQueryService( dataService );
    }
}

StandardTextQueryService.factory.$inject = [ 'dataService' ];
export default StandardTextQueryService;