// LINT_TAG E8ECDAE054422A19797D8F009214C5CB74AC4CDD1D171EA510789C1BA6B8B852
'use strict';

class CaTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeApprGroupRelList(params) {
        return this.dataService.getCaTypeApprGroupRelList(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'groupId',
                caption: lang.APPROVAL_GROUP
            },
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.ASSIGNMENT_ORDER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'groupDesc',
                caption: lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModifiedText',
                caption: lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelApprovalGroupService(dataService);
    }
}

CaTypeRelApprovalGroupService.factory.$inject = ['dataService'];
export default CaTypeRelApprovalGroupService;