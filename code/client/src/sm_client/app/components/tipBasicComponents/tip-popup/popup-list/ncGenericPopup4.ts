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
        let dataSource = {"ncsn": self.moduleSn};
        
        this.elements = [
            {
                "id": "ncGen4NCSN",
                "elementType": "tippopupinput",
                "displayLabelID": "NCSN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSource": dataSource,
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
                    "originalGridData": [],
                    "currentGridData": [],
                    "selectedRecord": null,
                    "editedRecordIndex": -1,
                    "selectedIndex": 0,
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
            "caption": lang['LETTER'],
            "allowEditing": false,
            "width": "80px"
        },
        {
            "alignment": 'center',
            "dataField": 'ncLine',
            "caption": lang['LINE'],
            "allowEditing": false,
            "width": "80px"
        },
        {
            "alignment": 'center',
            "dataField": 'defectCode',
            "caption": lang['DEFECT_CODE'],
            "allowEditing": false,
            "width": "100px"
        },
        {
            "alignment": 'center',
            "dataField": 'causeCode',
            "caption": lang['CAUSE_CODE'],
            "allowEditing": false,
            "width": "100px",
        },
        {
            "alignment": 'center',
            "dataField": 'operIdRemove',
            "caption": lang['OPERATOR_STAMP_1'],
            "allowEditing": true,
            "width": "120px",
            "editorOptions": {
                "maxLength": 8
            }
        },
        {
            "alignment": 'center',
            "dataField": 'hours1',
            "caption": lang['HOURS_1'],
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "editorOptions": {
                "maxLength": 8
            },
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = value || 0;
                const hours2 = currentRowData.hours2 || 0;
                const hours3 = currentRowData.hours3 || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'operIdFailure',
            "caption": lang['OPERATOR_STAMP_2'],
            "allowEditing": true,
            "width": "120px",
            "editorOptions": {
                "maxLength": 8
            }
        },
        {
            "alignment": 'center',
            "dataField": 'hours2',
            "caption": lang['HOURS_2'],
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "editorOptions": {
                "maxLength": 8
            },
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = currentRowData.hours1 || 0;
                const hours2 = value || 0;
                const hours3 = currentRowData.hours3 || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'operId3',
            "caption": lang['OPERATOR_STAMP_3'],
            "allowEditing": true,
            "width": "120px",
            "editorOptions": {
                "maxLength": 8
            }
        },
        {
            "alignment": 'center',
            "dataField": 'hours3',
            "caption": lang['HOURS_3'],
            "allowEditing": true,
            "width": "80px",
            "dataType": "number",
            "editorOptions": {
                "maxLength": 8
            },
            "setCellValue": function(rowData, value, currentRowData) {
                const hours1 = currentRowData.hours1 || 0;
                const hours2 = currentRowData.hours2 || 0;
                const hours3 = value || 0;
                rowData.reworkHrs = hours1 + hours2 + hours3;
                this.defaultSetCellValue(rowData, value, currentRowData);
            }
        },
        {
            "alignment": 'center',
            "dataField": 'reworkHrs',
            "caption": lang['TOTAL_HOURS'],
            "allowEditing": false,
            "width": "100px",
            "dataType": "number",
            "editorOptions": {
                "maxLength": 8
            }
        },
        {
            "alignment": 'center',
            "dataField": 'qualIdFailure',
            "caption": lang['QUAL_STAMP'],
            "allowEditing": true,
            "width": "120px",
            "editorOptions": {
                "maxLength": 8
            },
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
            "caption": lang['CLOSE_DATE'],
            "allowEditing": true,
            "width": "100px",
            "dataType": "datetime",
            "format": "MM/dd/yyyy hh:mm:ss a"
        }
    ];
}