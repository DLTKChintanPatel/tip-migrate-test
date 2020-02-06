// LINT_TAG 8F391AF3BE6170C8E7DBD4BBE8DEBE2F360A583719D7C5111031743236628677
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
                "dataField": 'dateRevised',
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
