// LINT_TAG FA42DBD47A097C60B99AF83A59160A7BD2D8D6B7E3F995F494278AB0CC41ACC7
'use strict';

class auditObjectiveCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new auditObjectiveCommentsService(dataService);
    }
}

auditObjectiveCommentsService.factory.$inject = ['dataService'];
export default auditObjectiveCommentsService;