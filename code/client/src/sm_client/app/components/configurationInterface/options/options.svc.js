// LINT_TAG A635F25B9C7533E12C813F91175CDEA418712E0D40585CBCF36E4D3CAB1DB0CC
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

    static factory (dataService) {
        return new optionsService(dataService);
    }
}

optionsService.factory.$inject = [ 'dataService' ];
export default optionsService;