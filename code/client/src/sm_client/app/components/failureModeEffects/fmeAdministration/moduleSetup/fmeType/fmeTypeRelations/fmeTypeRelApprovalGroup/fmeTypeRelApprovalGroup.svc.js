// LINT_TAG 991698CBBE388AEE3CFCEAD548D964532802231E22E56BCBA1BD0E4B5BA84D93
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
                "dataType":  'string',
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
                "dataType":     'date',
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
