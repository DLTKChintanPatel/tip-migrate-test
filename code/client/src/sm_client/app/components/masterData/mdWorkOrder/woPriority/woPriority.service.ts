import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { UpdateOrSaveSfePriorityRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateOrSaveSfePriorityRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class WOPriorityService {
    constructor(private angularDataService: AngularDataService) {};

    updateSaveSfePriority(params: UpdateOrSaveSfePriorityRequestDTO) {
        this.angularDataService.updateSaveSfePriority(params).pipe(
            map(response => response.body)
        );
    }

    updateWorkOrder(params: SaveWorkOrderDataRequestDTO) {
        this.angularDataService.updateWorkOrder(params).pipe(
            map(response => response.body)
        );
    }
}