import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component";
import { TipGridColumn } from "../../grid/grid.types";

export const ncGenericPopup4: TipPopupUiElement = {
    "popupId": 44,
    "popupTitle": "NC_GENERIC_POPUP_4",
    "model": "",
    "moduleType": "NC",
    "auditTrail": false,
    "saveGridDataOnOk": true,
    "elements": [],

    prepareElements(self: TipPopupComponent) {
        let dataSource = self.currentPopupData;
        let dataSourceName = "currentPopupData";
        
        this.elements = [
            {
                "id": "ncGen4NCSN",
                "elementType": "tippopupinput",
                "displayLabelID": "NCSN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSource": dataSource,
                "dataSourceName": dataSourceName,
                "bindValue": "ncsn",
                "cssClass": "col-sm-2 tip-pop-up-box-2 form-control",
                "cssClassLabel": "col-sm-2",
                "cssClassParent": "col-sm-12 tip-pop-up-parent-div form-inline",
                "cssStyleParent": {'margin-bottom': '10px'},
            },
            {
                "id": "ncGen4Grid",
                "elementType": "grid",
                "isVisible": true,
                "cssClassParent": "col-sm-12 tip-pop-up-parent-div",
                "gridPopup": {
                    "resultsPropertyName": "ncGenericPop4List",
                    "getGridColumns": getNcGenericPop4GridColumns,
                    "editable": true,
                    "enableNavigation": true,
                    "saveDataDisable": true,
                },
            }
        ];
    }
}

function getNcGenericPop4GridColumns(lang: Map<string, string>): TipGridColumn[] {
    return [
        {
            "alignment": 'center',
            "dataField": 'ncLetter',
            "caption": lang['LETTER'] || 'Letter',
            "allowEditing": false,
            "width": "80px"
        },
        {
            "alignment": 'center',
            "dataField": 'ncLine',
            "caption": lang['LINE'] || 'Line',
            "allowEditing": false,
            "width": "80px"
        },
        {
            "alignment": 'center',
            "dataField": 'defectCode',
            "caption": lang['DEFECT_CODE'] || 'Defect Code',
            "allowEditing": false,
            "width": "100px"
        },
        {
            "alignment": 'center',
            "dataField": 'causeCode',
            "caption": lang['CAUSE_CODE'] || 'Cause Code',
            "allowEditing": false,
            "width": "100px"
        },
        {
            "alignment": 'center',
            "dataField": 'operIdRemove',
            "caption": lang['OPERATOR_STAMP_1'] || 'Operator Stamp 1',
            "allowEditing": true,
            "width": "120px"
        },
        {
            "alignment": 'center',
            "dataField": 'hours1',
            "caption": lang['HOURS_1'] || 'Hours 1',
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = value || 0;
                const hours2 = rowData.hours2 || 0;
                const hours3 = rowData.hours3 || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'operIdFailure',
            "caption": lang['OPERATOR_STAMP_2'] || 'Operator Stamp 2',
            "allowEditing": true,
            "width": "120px"
        },
        {
            "alignment": 'center',
            "dataField": 'hours2',
            "caption": lang['HOURS_2'] || 'Hours 2',
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = rowData.hours1 || 0;
                const hours2 = value || 0;
                const hours3 = rowData.hours3 || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'operId3',
            "caption": lang['OPERATOR_STAMP_3'] || 'Operator Stamp 3',
            "allowEditing": true,
            "width": "120px"
        },
        {
            "alignment": 'center',
            "dataField": 'hours3',
            "caption": lang['HOURS_3'] || 'Hours 3',
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = rowData.hours1 || 0;
                const hours2 = rowData.hours2 || 0;
                const hours3 = value || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'reworkHrs',
            "caption": lang['TOTAL_HOURS'] || 'Total Hours',
            "allowEditing": false,
            "width": "100px",
            "dataType": "number"
        },
        {
            "alignment": 'center',
            "dataField": 'qualIdFailure',
            "caption": lang['QUALITY_STAMP'] || 'Quality Stamp',
            "allowEditing": true,
            "width": "120px",
            "setCellValue": function(rowData, value, currentRowData) {
                if (value) {
                    rowData.qualDateFailure = new Date();
                }
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'qualDateFailure',
            "caption": lang['CLOSE_DATE'] || 'Close Date',
            "allowEditing": true,
            "width": "100px",
            "dataType": "datetime",
            "format": "MM/dd/yyyy hh:mm:ss a"
        }
    ];
}