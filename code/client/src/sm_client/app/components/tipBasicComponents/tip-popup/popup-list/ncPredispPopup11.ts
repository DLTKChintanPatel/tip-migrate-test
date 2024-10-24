import { TIP_POPUP_IDS } from "../../../common/enums-angular"
import { GridComponent } from "../../grid/grid.component";
import { TipGridColumn } from "../../grid/grid.types";
import { TipQaUiElement } from "../../tip-qa-ui/tip-qa-ui.types";
import { TipPopupComponent, TipPopupUiElement } from "../tip-popup.component"

export const ncPredispPopup11: TipPopupUiElement = {
    "popupId":          TIP_POPUP_IDS.NC_PREDISPOSITION_POPUP_11,
    "popupTitle":       "NC_PREDISPOSITION_POPUP_11",
    "model":            "ncDetailPop12List",
    "moduleType":       "NC",
    "auditTrail":       false,
    "elements":         [],

    prepareElements(self: TipPopupComponent) {
        let gridContainer = "NcPredispositionPopup11GridContainer";
        let gridGenericName = "NcPredispositionPopup11GridGenericName";
        let elementList: TipQaUiElement[] = [{
            "id":                   "letterAndLine",
            "elementType":          "tippopupinput",
            "displayLabelID":       "LINE",
            "isVisible":            true,
            "isReadOnly":           true,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "letterAndLine",
            "cssClass":             "col-sm-3 tip-pop-up-box-1 form-control",
            "cssClassLabel":        "col-sm-1",
            "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        },{
            "id":                   "ncPredispositionPopup11Grid",
            "elementType":          "tippopupgrid",
            "isVisible":            true,
            "isGridCanEdit":        true,
            "isAddEnabled":         true,
            "isDeleteEnabled":      true,
            "isReadOnly":           self.screenIsViewOnly,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "list", // TODO
            "gridConfig":           prepareGridConfig(gridContainer, self.screenIsViewOnly, self.lang),
            "gridContainer":        gridContainer,
            "genericName":          gridGenericName,
            "cssClassParent":       "col-sm-12",
        },{
            "id":                   "reliabilityComments",
            "elementType":          "tippopuptextareawithouthtml",
            "displayLabelID":       "RELIABILITY_COMMENTS",
            "isVisible":            true,
            "isReadOnly":           self.screenIsViewOnly,
            "dataSource":           self.currentPopupData,
            "dataSourceName":       "currentPopupData",
            "bindValue":            "reliabilityComments",
            "cssClass":             "col-sm-9",
            "cssClassLabel":        "col-sm-3",
            "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        },{
            "id":                   "requiredForPopupToBeComplete",
            "elementType":          "tippopuplabel",
            "displayLabelID":       "REQUIRED_FOR_POPUP_TO_BE_COMPLETE",    
            "isVisible":            true,       
            "cssClassLabel":        "col-sm-12 text-center",
            "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        }];

        this.elements = elementList;
    }
}

function prepareGridConfig(gridContainer: string, screenIsViewOnly: boolean, lang: Map<string, string>) {
    let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);
    gridConfig.columns = getGridColumns(lang, screenIsViewOnly);
    gridConfig.columnAutoWidth = true;
    gridConfig.editing = {
        "mode":          'cell',
        "allowUpdating": !screenIsViewOnly,
    };
    return gridConfig;
}

function getGridColumns(lang: Map<string, string>, screenIsViewOnly: boolean) {
    let columns: Array<TipGridColumn> = [{
        "id":               'refDesignation',
        "alignment":        'center',
        "dataField":        'refDesignation',
        "caption":          lang["REF_DESIGNATION"] + "*",
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 8, "elementAttr": { "class": "uppercase" } },
    },{
        "id":               'componentPartNumber',
        "alignment":        'center',
        "dataField":        'componentPartNumber',
        "caption":          lang["COMPONENT_PART_NUMBER"] + "*",
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 50, "elementAttr": { "class": "uppercase" } },
    },{
        "id":               'partsListFindNumber',
        "alignment":        'center',
        "dataField":        'partsListFindNumber',
        "caption":          lang["PARTS_LIST_FIND_NUMBER"],
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 50 },
    },{
        "id":               'faultCorrected',
        "alignment":        'center',
        "dataField":        'faultCorrected',
        "caption":          lang["FAULT_CORRECTED"] + "*",
        "allowEditing":     screenIsViewOnly,
    },{
        "id":               'dateCode',
        "alignment":        'center',
        "dataField":        'dateCode',
        "caption":          lang["DATE_CODE"],
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 20 },
    },{
        "id":               'lotCodeSerialNumber',
        "alignment":        'center',
        "dataField":        'lotCodeSerialNumber',
        "caption":          lang["LOT_CODE_SN"],
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 40 },
    },{
        "id":               'manufacturer',
        "alignment":        'center',
        "dataField":        'manufacturer',
        "caption":          lang["MANUFACTURER"],
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 25 },
    },{
        "id":               'mfrPartNumber',
        "alignment":        'center',
        "dataField":        'mfrPartNumber',
        "caption":          lang["MFR_PART_NUMBER"],
        "allowEditing":     screenIsViewOnly,
        "editorOptions":    { "maxLength": 50 },
    },{
        "id":               'quantity',
        "alignment":        'center',
        "caption":          lang["QUANTITY"],
        "dataField":        'quantity',
        "dataType":         'number',
        "editorOptions":    { "min": 0, "max": 9999 },
        "allowEditing":     screenIsViewOnly,
    }];
    return columns;
}