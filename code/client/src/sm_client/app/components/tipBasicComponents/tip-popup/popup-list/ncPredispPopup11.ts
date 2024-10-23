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
            "cssClassLabel":        "col-sm-2",
            "cssClassParent":       "col-sm-12 tip-pop-up-parent-div form-inline",
        },{
            "id":                   "letterAndLine",
            "elementType":          "tippopupgridwithbuttonrow",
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

function getGridColumns(lang: Map<string, string>, screenIsViewOnly: boolean,) {
    let columns: Array<TipGridColumn> = [{
        "id":           'dateCode',
        "alignment":    'center',
        "dataField":    'dateCode',
        "caption":      lang["DATE_CODE"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'faultCorrected',
        "alignment":    'center',
        "dataField":    'faultCorrected',
        "caption":      lang["FAULT_CORRECTED"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'lotCodeSerialNumber',
        "alignment":    'center',
        "dataField":    'lotCodeSerialNumber',
        "caption":      lang["LOT_CODE"], // TODO
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'manufacturer',
        "alignment":    'center',
        "dataField":    'manufacturer',
        "caption":      lang["ASSET_MANUFACTURER"], // TODO
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'mfrPartNumber',
        "alignment":    'center',
        "dataField":    'mfrPartNumber',
        "caption":      lang["DESCRIPTION"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'componentPartNumber',
        "alignment":    'center',
        "dataField":    'componentPartNumber',
        "caption":      lang["DESCRIPTION"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'partsListFindNumber',
        "alignment":    'center',
        "dataField":    'partsListFindNumber',
        "caption":      lang["DESCRIPTION"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'quantity',
        "alignment":    'center',
        "dataField":    'quantity',
        "caption":      lang["QUANTITY"],
        "allowEditing": screenIsViewOnly,
    },{
        "id":           'refDesignation',
        "alignment":    'center',
        "dataField":    'refDesignation',
        "caption":      lang["DESCRIPTION"],
        "allowEditing": screenIsViewOnly,
    }];
    return columns;
}