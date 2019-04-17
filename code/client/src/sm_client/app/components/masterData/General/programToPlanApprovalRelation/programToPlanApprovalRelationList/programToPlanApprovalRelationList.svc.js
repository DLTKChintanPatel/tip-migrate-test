// LINT_TAG 7400142FB11D085284F32E880E1EEB8E48A0F54C59A1E77061AD89931EDE9BB2
'use strict';

class ProgramToPlanApprovalRelationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getProgramCodeListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM,
            },
            {
                alignment: 'center',
                dataField: 'programDesc',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new ProgramToPlanApprovalRelationListService(dataService);
    }
}

ProgramToPlanApprovalRelationListService.factory.$inject = ['dataService'];
export default ProgramToPlanApprovalRelationListService;
