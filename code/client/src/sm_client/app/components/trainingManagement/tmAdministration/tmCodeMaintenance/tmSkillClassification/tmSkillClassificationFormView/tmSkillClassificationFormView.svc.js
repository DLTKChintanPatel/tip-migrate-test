// LINT_TAG 67181E571CBCC899C626922C5506229AB03288D23910B60A955DC2446A70ABFE
'use strict';

class tmSkillClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationFormViewService( dataService );
    }
}

tmSkillClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationFormViewService;
