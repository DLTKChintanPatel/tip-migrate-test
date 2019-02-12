// LINT_TAG 1CBA1EDC9BCBF7DA76F9062C9F73D98B390371F18E158B1641ECC67869BFD6BE
'use strict';

class ChTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChTypeCommentsService(dataService);
    }
}

ChTypeCommentsService.factory.$inject = ['dataService'];
export default ChTypeCommentsService;