// LINT_TAG FA6094A669678E2D320660588905B0736318A6D67224CC15788EC0D7D8D760B0
'use strict';

class CommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CommentsService(dataService);
    }
}

CommentsService.factory.$inject = ['dataService'];
export default CommentsService;
