// LINT_TAG 5D00C1F344A736262F4ECD2CCC3F773B2897AF53A8B9FA2E6447F9C15E498C85
'use strict';

class fmeLoginIdRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getApprovalLoginIdRelation(params) {
        return this.dataService.getApprovalLoginIdRelation(params).then(result => result.data);
    }

    removeApprovalLoginIdRelation(params) {
        return this.dataService.removeApprovalLoginIdRelation(params).then(result => result.data);
    }

    updateApprovalLoginIdRelation(params) {
        return this.dataService.updateApprovalLoginIdRelation(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    getListGridColumns (lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'useAsPrimary',
                "caption":            lang.PRIMARY_FME_EMAIL_RECIPIENT,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.useAsPrimary == 'T' || data.useAsPrimary == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'useAsEscalation',
                "caption":            lang.USE_FOR_FME_ESCALATION,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.useAsEscalation == 'T' || data.useAsEscalation == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToApprovals',
                "caption":            lang.APPLIES_TO_APPROVALS,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.appliesToApprovals == 'T' || data.appliesToApprovals == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'whoModified',
                "caption":            lang.REVISED_BY,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.whoModified) ? data.whoModified : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.dateModified) ? self.dataService.dateToFrmtDateDetailed(data.dateModified) : null;
                    return cellvalue;
                },
                "dataType": 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new fmeLoginIdRelationService(dataService);
    }
}

fmeLoginIdRelationService.factory.$inject = [ 'dataService' ];

export default fmeLoginIdRelationService;
