// LINT_TAG E573EE9DC95D016DE7EA3ABA2BE72FE99EB3C119F0365E34A4F202F1C358389D
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { SaveUpdateRecordToolUsagesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateRecordToolUsagesRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class RecordToolUsageService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(map(result => result.body));
    }

    saveOrUpdateRecordToolUsages(params: SaveUpdateRecordToolUsagesRequestDTO) {
        return this.angularDataService.saveOrUpdateRecordToolUsages(params).pipe(map(result => result.body));
    }

    getGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'recordToolUsageGrid1',
                "alignment":        'center',
                "dataField":        'toolNumber',
                "caption":          lang["ASSET_NUMBER"],
                "cellTemplate":     "toolNumViewTemplate",
                "editCellTemplate": "toolNumEditTemplate"
            },
            {
				"id":	'recordToolUsageGrid2',
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}
