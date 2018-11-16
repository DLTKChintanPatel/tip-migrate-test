// LINT_TAG 51D7B24D2BD5358EEFB606C66C839740DB1E320AC60119D0C89AF64DFD21E588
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
