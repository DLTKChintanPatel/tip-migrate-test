import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { InspectionLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class InspectionLevelListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getInspectionLevelListForCodeMaintenance(params: InspectionLevelListRequestDTO) {
        return this.angularDataService.getInspectionLevelListForCodeMaintenance(params).pipe(map(response => response.body));
    }
}