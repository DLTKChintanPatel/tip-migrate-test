// LINT_TAG 89734030E315672B33CB7A1A4070022C1AB7117B43E8FC7E4694C9358293E764
'use strict';

class ncNcToChRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncNcToChRelationService(dataService);
    }
}

ncNcToChRelationService.factory.$inject = [ 'dataService' ];
export default ncNcToChRelationService;