import { Injectable } from "@angular/core";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class WorkOrderStepRelationService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOperationNotes(request) {
        return this.angularDataService.getOperationNotes(request).pipe(map(response => response.body ));
    }


    getAssignedSerialNumbersForWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getAssignedSerialNumbersForWorkOrder(params).pipe(map(response => response.body))
    } 

}