// LINT_TAG 4E5846C51BEF94701C09FB1D5CBA9784C258214FC4A57B3132828A398EBEA31C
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