import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRDetailsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model';
import { GtRRValuesDTO } from 'src/sm_client/app/common/dataservice/dto/gtRRValuesDTO.model';

@Injectable({
    providedIn: 'root',
})

export class GageRRAngularService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteGtRrRecord(params: GageRRDetailsRequestDTO){
        return this.angularDataService.deleteGtRrRecord(params).pipe(
            map(response => response.body)
          );
    }

    saveGtRrValues(params: GtRRValuesDTO) {
        return this.angularDataService.saveGtRrValues(params).pipe(
            map(response => response.body)
          );
    }
}