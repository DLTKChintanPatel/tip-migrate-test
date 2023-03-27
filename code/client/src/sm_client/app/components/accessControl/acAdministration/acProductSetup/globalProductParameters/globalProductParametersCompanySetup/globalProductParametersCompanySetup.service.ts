'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "../../../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class GlobalProductParametersCompanySetupService {
    constructor() {
    }

    getListGridColumns (lang: Map<string, string>, viewOnly: boolean ) : Array<TipGridColumn>{
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'name',
                "caption":      lang['MODULE'],
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'displayKey',
                "caption":            lang['DESCRIPTION'],
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return lang[data.displayKey] ? lang[data.displayKey] : data.displayKey;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'enabled',
                "caption":      lang['ENABLED'],
                "dataType":     "boolean",
                "allowEditing": !viewOnly
            }
        ];
        return columns;
    }
}