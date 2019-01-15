// LINT_TAG 39BA72644A3A94BB431562017F1FDF861C4D5C508A61DBF7DA5761BA47BC2603
'use strict';

class tmSkillClassificationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationListService( dataService );
    }
}

tmSkillClassificationListService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationListService;