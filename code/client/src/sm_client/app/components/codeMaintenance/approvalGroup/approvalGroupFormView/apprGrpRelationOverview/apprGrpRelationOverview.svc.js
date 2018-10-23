// LINT_TAG 854EF871196348D1319C3E820F8D2E827F6069A04965C72210FE1D8E069CCA59
'use strict';

class apprGrpRelationOverviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL
            },
            {
                "alignment":    'center',
                "dataField":    'securityGroupRelation',
                "caption":      lang.SECURITY_GROUP_RELATION,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.securityGroupRelation == 'T' || data.securityGroupRelation == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'securityGroup',
                "caption":      lang.SECURITY_GROUP
            },
            {
                "alignment":    'center',
                "dataField":    'approvalGroupRelation',
                "caption":      lang.APPROVAL_GROUP_RELATION,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.approvalGroupRelation == 'T' || data.approvalGroupRelation == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'appliesToCa',
                "caption":      lang.APPLIES_TO_CA,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'appliesToNc',
                "caption":      lang.APPLIES_TO_NC,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new apprGrpRelationOverviewService( dataService );
    }
}

apprGrpRelationOverviewService.factory.$inject = [ 'dataService' ];
export default apprGrpRelationOverviewService;
