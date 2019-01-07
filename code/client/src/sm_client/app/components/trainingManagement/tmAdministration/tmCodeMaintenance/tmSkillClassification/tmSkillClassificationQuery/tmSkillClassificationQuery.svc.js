// LINT_TAG 5887AB56BF21A5D79810DBC0BCC8C3265DA64DA23DCCC1DB42451AE0A047965F
'use strict';

class tmSkillClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSkillClassificationQueryService( dataService );
    }
}

tmSkillClassificationQueryService.factory.$inject = [ 'dataService' ];
export default tmSkillClassificationQueryService;