// LINT_TAG FADE41FEABE76380B0B24728D5B0A2CC17F3BC9CEACA828FE774CFF01CB179B9
'use strict';

class CmTypeRelApprovalGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTypeApprGroupRelList(params) {
        return this.dataService.getCmTypeApprGroupRelList(params).then(result => result.data);
    }

    updateSaveCmApprGroupRelRecord(params) {
        return this.dataService.updateSaveCmApprGroupRelRecord(params).then(result => result.data);
    }

    deleteCmTypeApprGroupRelRecord(params) {
        return this.dataService.deleteCmTypeApprGroupRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'groupId',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment":     'center',
                "dataField":     'asmntOrder',
                "caption":       lang.ASSIGNMENT_ORDER,
                "dataType":      'number',
                "editorOptions": {
                    "min": 0,
                    "max": 999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'groupDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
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
        return new CmTypeRelApprovalGroupService(dataService);
    }
}

CmTypeRelApprovalGroupService.factory.$inject = [ 'dataService' ];

export default CmTypeRelApprovalGroupService;