import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { GetSfePriorityRequestDTO } from "../../../../common/dataservice/dto/getSfePriorityRequestDTO.model";
import { SaveWorkOrderDataRequestDTO } from "../../../../common/dataservice/dto/saveWorkOrderDataRequestDTO.model";

import { UpdateOrSaveSfePriorityRequestDTO } from "../../../../common/dataservice/dto/updateOrSaveSfePriorityRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class WOPriorityService {
    constructor(private angularDataService: AngularDataService) {};

    updateSaveSfePriority(params: UpdateOrSaveSfePriorityRequestDTO)  {
      return   this.angularDataService.updateSaveSfePriority(params).pipe(
            map(response => response.body)
        );
    }

    updateWorkOrder(params: SaveWorkOrderDataRequestDTO) {
      return  this.angularDataService.updateWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getSfePriority(params: GetSfePriorityRequestDTO) {
        return this.angularDataService.getSfePriority(params).pipe(
            map(response => response.body)
        )
    }

    deleteSfePriority(params: UpdateOrSaveSfePriorityRequestDTO) {
        return this.angularDataService.deleteSfePriority(params).pipe(
            map(response => response.body)
        )
    }
}