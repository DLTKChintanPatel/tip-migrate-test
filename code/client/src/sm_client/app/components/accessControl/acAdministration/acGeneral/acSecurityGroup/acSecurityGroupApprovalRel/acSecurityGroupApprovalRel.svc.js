// LINT_TAG E52D6DC57CB4230C23EB5090D5E6AA13D7BE412D235F44B742D00E426A8FE81D
'use strict';
import $log from 'hlog';

class acSecurityGroupApprovalRelService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let self = this;
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'approvalGroup',
                "caption":       lang.APPROVAL_GROUP,
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
            },
            {
                "alignment":          'center',
                "dataField":          'approvalGroupDesc',
                "caption":            lang.DESCRIPTION,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvalGroupDesc) ? data.approvalGroupDesc : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'whoModified',
                "caption":            lang.REVISED_BY,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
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
                "dataType":           'date',
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified)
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

    static factory (dataService) {
        return new acSecurityGroupApprovalRelService(dataService);
    }
}

acSecurityGroupApprovalRelService.factory.$inject = [ 'dataService' ];
export default acSecurityGroupApprovalRelService;