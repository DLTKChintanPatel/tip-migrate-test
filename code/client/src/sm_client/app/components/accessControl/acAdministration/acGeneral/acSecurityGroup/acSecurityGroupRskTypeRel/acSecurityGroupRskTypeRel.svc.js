// LINT_TAG B1A6898B77546ED7A355C6D936120801A97814AA35505A6D0582FDBADC9CCCF9
'use strict';

class acSecurityGroupRskTypeRelService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecGrpToRskTypeRelList(params) {
        return this.dataService.getSecGrpToRskTypeRelList(params).then(result => result.data);
    }

    updateSecGrpToRskTypeRel(params) {
        return this.dataService.updateSecGrpToRskTypeRel(params).then(result => result.data);
    }

    getActiveTypeList(params) {
        return this.dataService.getActiveTypeList(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'rskType',
                "caption":   lang.RSK_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'rskTypeDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'allowCreate',
                "caption":            lang.ALLOW_ABILITY_TO_CREATE,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowCreate == 'T' || data.allowCreate == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowEdit',
                "caption":            lang.ALLOW_ABILITY_TO_EDIT,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowEdit == 'T' || data.allowEdit == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowView',
                "caption":            lang.ALLOW_ABILITY_TO_VIEW,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.allowView == 'T' || data.allowView == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowClose',
                "caption":            lang.ALLOW_ABILITY_TO_CLOSE,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowClose == 'T' || data.allowClose == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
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
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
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
        return new acSecurityGroupRskTypeRelService(dataService);
    }
}

acSecurityGroupRskTypeRelService.factory.$inject = [ 'dataService' ];

export default acSecurityGroupRskTypeRelService;