// LINT_TAG 763BA96049DAF0D7AF076628A7B8C19EE44AF7332F372E07709CB5E8F00338B5
'use strict';

class FmeTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeTypeApprGroupRelList(params) {
        return this.dataService.getFmeTypeApprGroupRelList(params).then(result => result.data);
    }

    updateSaveFmeApprGroupRelRecord(params) {
        return this.dataService.updateSaveFmeApprGroupRelRecord(params).then(result => result.data);
    }

    deleteFmeTypeApprGroupRelRecord(params) {
        return this.dataService.deleteFmeTypeApprGroupRelRecord(params).then(result => result.data);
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
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new FmeTypeRelApprovalGroupService(dataService);
    }
}

FmeTypeRelApprovalGroupService.factory.$inject = [ 'dataService' ];

export default FmeTypeRelApprovalGroupService;