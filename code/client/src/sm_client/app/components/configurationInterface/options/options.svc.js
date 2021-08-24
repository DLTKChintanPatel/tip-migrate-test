// LINT_TAG C25CAE240440E3B6657270AA03CCB14854DE391A7A61E7E8B7C0BB2A14B93692
'use strict';
import $log from 'hlog';

class optionsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getGridAgentWipOperationColumns(lang, context) {
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'RSTATUS',
                "caption":            lang.STATUS,
                "dataType":           "boolean",
                "calculateCellValue": (rowData) => {
                    return rowData.RSTATUS == 'T' ? true : false;
                },
                "setCellValue": (newData, value) => {
                    console.log(newData);
                    newData.RSTATUS = value == true ? 'T' : 'F';
                }
            },
            {
                "alignment": 'center',
                "dataField": 'InvOrg',
                "caption":   lang.INV_ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPOperation',
                "dataType":  'number',
                "caption":   lang.WIP_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPTransType',
                "caption":   lang.TRANSACTION_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'SNAssignOperation',
                "caption":      lang.SN_ASSIGN_OPERATIONS,
                "cellTemplate": (cellElement, cellInfo) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxRadioGroup({
                            "items": [ {
                                "text": lang.ASSIGN,
                                "id":   'A'
                            }, {
                                "text": lang.UNASSIGN,
                                "id":   'U'
                            } ],
                            "valueExpr": 'id',
                            "value":     cellInfo.data.SNAssignOperation == 'A' ? 'A' : 'U',
                            "layout":    'horizontal',
                            "readOnly":  true
                        });
                },
                "editCellTemplate": (cellElement, cellInfo) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxRadioGroup({
                            "items": [ {
                                "text": lang.ASSIGN,
                                "id":   'A'
                            }, {
                                "text": lang.UNASSIGN,
                                "id":   'U'
                            } ],
                            "valueExpr":      'id',
                            "value":          cellInfo.data.SNAssignOperation == 'A' ? 'A' : 'U',
                            "layout":         'horizontal',
                            "readOnly":       false,
                            "onValueChanged": (e) => {
                                cellInfo.setValue(e.value);
                                // context.domain.recordEdited = true;
                            }
                        });
                }
            },
        ];
        return columns;
    }

    getSAPVendorGridColumns(lang, self) {
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'purchasingOrganization',
                "caption":         lang.PURCHASING_ORGANIZATION,
                "validationRules": [
                    {
                        "type":               'custom',
                        "context":            self,
                        "validationCallback": self.validateSAPVendorOptionPurchasingOrg
                    } ],
            },
            {
                "alignment":       'center',
                "dataField":       'companyCode',
                "caption":         lang.COMPANY_CODE,
                "validationRules": [
                    {
                        "type":               'custom',
                        "context":            self,
                        "validationCallback": self.validateSAPVendorOptionCompanyCode
                    } ],
            },
        ];
        return columns;
    }

    getActiveDirectoryPersonnelDBMapGridColumns(lang, self, allowEdit) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'DatabaseField',
                "caption":      lang.DATABASE_FIELD,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'ActiveDirectoryField',
                "caption":   lang.ACTIVE_DIRECTORY_FIELD,
                "lookup":    {
                    "dataSource": [ "THIS", "TEST" ] //To-do Populate with AD Field list..
                },
                "allowEditing": allowEdit
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new optionsService(dataService);
    }
}

optionsService.factory.$inject = [ 'dataService' ];
export default optionsService;
