// LINT_TAG 35CF186A99133DEB9CAA54A608520EDFE18744E8571CDCD49616630AE472E2DB
'use strict';

class ProgramToPlanApprovalRelationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getProgramCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new ProgramToPlanApprovalRelationListService(dataService);
    }
}

ProgramToPlanApprovalRelationListService.factory.$inject = [ 'dataService' ];
export default ProgramToPlanApprovalRelationListService;
