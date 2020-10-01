// LINT_TAG 4FC4EDE73DB660B7FA727F0FAE990BBE56522F06F98D6DC93CFB2A10072F0D59
'use strict';

class apprRejectQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new apprRejectQueryService( dataService );
    }
}

apprRejectQueryService.factory.$inject = [ 'dataService' ];
export default apprRejectQueryService;