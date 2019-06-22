// LINT_TAG 6D540DD23CA65941797E93E6D8CAA1DE2C30632A8BD81CA14E3156840DEC04A5
'use strict';

class FindingCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateFindingCode(params) {
        return this.dataService.saveOrUpdateFindingCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new FindingCodeFormViewService( dataService );
    }
}

FindingCodeFormViewService.factory.$inject = [ 'dataService' ];
export default FindingCodeFormViewService;
