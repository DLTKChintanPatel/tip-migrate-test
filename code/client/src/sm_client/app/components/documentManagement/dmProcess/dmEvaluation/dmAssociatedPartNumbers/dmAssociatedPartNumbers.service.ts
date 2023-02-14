// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GDmItemMasterRel } from 'src/sm_client/app/common/dataservice/domain/gDmItemMasterRel.model';
import { GDmItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmItemMasterRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { DmProcessDomain } from '../../dmProcess.domain';

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedPartNumbersService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {
    }

    getRelationRecordList() {
        return lodash.get(this.domain, "dmData.items", []) ;
    }

    updateSaveRelationRecord(params: GDmItemMasterRequestDTO) {
        return this.angularDataService.updateSavedmAssocPartNumberRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: GDmItemMasterRel) {
        return this.angularDataService.deleteAssociatePartNumRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"],
                "cellTemplate": "partNumberViewTemplate",
                "editCellTemplate": "partNumberEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "dataType":     'string',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'designAuthority',
                "dataType":     'string',
                "caption":      lang["DESIGN_AUTHORITY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partGroup',
                "dataType":     'string',
                "caption":      lang["PART_GROUP"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticalityCode',
                "dataType":     'string',
                "caption":      lang["PART_CRITICALITY_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "dataType":     'string',
                "caption":      lang["COMMODITY_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partBuyer',
                "dataType":     'string',
                "caption":      lang["BUYER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang["PLANNER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}
