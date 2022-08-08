// LINT_TAG BF77ABC2347342F8564FD442ECAD55818AC70A0CEC6C33E4CC54A15C63E988E2
'use strict';

class ApqTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTypeApprGroupRelList(params) {
        return this.dataService.getApqTypeApprGroupRelList(params).then(result => result.data);
    }

    updateSaveApqApprGroupRelRecord(params) {
        return this.dataService.updateSaveApqApprGroupRelRecord(params).then(result => result.data);
    }

    deleteApqTypeApprGroupRelRecord(params) {
        return this.dataService.deleteApqTypeApprGroupRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'groupId',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption":   lang.ASSIGNMENT_ORDER,
                "dataType":  'number'
            },
            {
                "alignment":    'center',
                "dataField":    'groupDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'locateCode',
                "caption":      lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType ":    'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ApqTypeRelApprovalGroupService(dataService);
    }
}

ApqTypeRelApprovalGroupService.factory.$inject = [ 'dataService' ];

export default ApqTypeRelApprovalGroupService;