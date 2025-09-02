import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { InspectionLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class InspectionLevelListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getInspectionLevelListForCodeMaintenance(params: InspectionLevelListRequestDTO) {
        return this.angularDataService.getInspectionLevelListForCodeMaintenance(params);
            .pipe(map(response => response.body));
    }

    getInspectionLevelListCurrentGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'inspectionLevelListGrid1',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
				"id":	'inspectionLevelListGrid2',
                "alignment": 'center',
                "dataField": 'inspLevelName',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }
}