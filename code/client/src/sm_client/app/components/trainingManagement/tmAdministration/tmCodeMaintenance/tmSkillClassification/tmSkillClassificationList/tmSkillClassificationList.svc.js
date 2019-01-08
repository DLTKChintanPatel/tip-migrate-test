// LINT_TAG 1B1553BDEF238CCE2488D491B40EBB0D135FBEBC838685078C9D3D47523D47BF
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