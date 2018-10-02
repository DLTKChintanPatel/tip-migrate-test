// LINT_TAG C2D54BBF264AB27B8D25C2177855C990B68F66C3396641730E6E54C160023FC8
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;