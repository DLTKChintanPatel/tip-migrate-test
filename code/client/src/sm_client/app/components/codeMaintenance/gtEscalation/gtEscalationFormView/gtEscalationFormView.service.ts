'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SaveGtEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtEscalationDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtEscalationDomain } from '../gtEscalation.domain';

@Injectable({
    providedIn: 'root',
})
export class GtEscalationFormViewService {
    angularDataService: AngularDataService;
    domain: GtEscalationDomain;

    constructor(angularDataService: AngularDataService, gtEscalationDomain: GtEscalationDomain) {
        this.angularDataService = angularDataService;
        this.domain = gtEscalationDomain;
    }

    saveGtEscalationData(params: SaveGtEscalationDataRequestDTO) {
        return this.angularDataService.saveGtEscalationData(params)
            .pipe(map(response => response.body));
    }

    getGtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO) {
        return this.angularDataService.getGtMasterPreventiveMaintenance(params)
            .pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }

    getListGridColumns (lang: Map<string, string>, readOnly?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'gtEscalationFormViewGrid1',
                "alignment":    'center',
                "dataField":    'pmType',
                "caption":      lang['PREVENTIVE_MAINTENANCE_TYPE'],
                "cssClass":     'readonly',
                "allowEditing": false,
            },
            {
				"id":	'gtEscalationFormViewGrid2',
                "alignment":    'center',
                "dataField":    'escPmDate',
                "caption":      lang['DATE_NEXT_PM_ESC_DUE'],
                "dataType":     'date',
                "allowEditing": !readOnly
            },
            {
				"id":	'gtEscalationFormViewGrid3',
                "alignment":    'center',
                "dataField":    'escPmLoginid',
                "caption":      lang['LAST_PM_ESC_ID'],
                "allowEditing": !readOnly,
                "cellTemplate": "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate",
            },
        ];
        return columns;
    }
}

