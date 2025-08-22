// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MenuItemAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/menuItemAccessRequestDTO.model';
import { SaveModuleAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveModuleAccessRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class MenuItemAccessDetailsService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang) {
        let defaultColumnConfig = {
            "allowFiltering":  false,
            "allowGrouping":   false,
            "allowReordering": false,
            "allowSearch":     false,
            "allowSorting":    false
        };
        let columns: TipGridColumn[] = [ {
            "alignment": 'left',
            "dataField": 'menuItemDesc',
            "caption":   lang.MENU_ITEM,
            ...defaultColumnConfig
        }, {
            "alignment": 'left',
            "dataField": 'menuTypeDefinition',
            "caption":   lang.ITEM_TYPE,
            ...defaultColumnConfig
        }, {
            "alignment": 'left',
            "dataField": 'accessType',
            "caption":   lang.ACCESS_TYPE,
            ...defaultColumnConfig
        } ];
        return columns;
    }

    getMenuItemAccessList(params: MenuItemAccessRequestDTO) {
        return this.angularDataService.getMenuItemAccessList(params).pipe(
            map(response => response.body));
    }

    saveMenuItemAccessList(params: SaveModuleAccessRequestDTO) {
        return this.angularDataService.saveMenuItemAccessList(params).pipe(
            map(response => response.body));
    }
}

