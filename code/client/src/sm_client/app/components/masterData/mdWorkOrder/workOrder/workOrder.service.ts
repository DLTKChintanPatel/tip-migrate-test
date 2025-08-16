import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { SaveWorkOrderDataRequestDTO } from "../../../../common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { validatePartNumAndPopulateRequestDTO } from "../../../../common/dataservice/dto/validatePartNumAndPopulateRequestDTO.model";
import { WoOpStepRelRequestDTO } from "../../../../common/dataservice/dto/woOpStepRelRequestDTO.model";
import { WorkOrderAssociatedPlanRequestDTO } from "../../../../common/dataservice/dto/workOrderAssociatedPlanRequestDTO.model";
import { WorkOrderCompleteRequest } from "../../../../common/dataservice/dto/workOrderCompleteRequest.model";
import { WorkOrderQueryRequestDTO } from "../../../../common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderRequestDTO } from "../../../../common/dataservice/dto/workOrderRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class WorkOrderService {
    constructor(private angularDataService: AngularDataService) {};

    getPreWOQueryData(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getPreWOQueryData(params).pipe(
            map(response => response.body)
        );
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getWorkOrderAssociatedPlan(params: WorkOrderAssociatedPlanRequestDTO) {
        return this.angularDataService.getWorkOrderAssociatedPlan(params).pipe(
            map(response => response.body)
        );
    }

    woCloseValidation(params: WorkOrderCompleteRequest) {
          return this.angularDataService.woCloseValidation(params).pipe(
            map(response => response.body)
          )
    }

    saveOrUpdateWorkOrderData(params: SaveWorkOrderDataRequestDTO) {
        return this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(
            map(response => response.body)
        )
    }

    validatePartNumAndPopulateData(params: validatePartNumAndPopulateRequestDTO) {
        return this.angularDataService.validatePartNumAndPopulateData(params).pipe(
            map(response => response.body)
        )
    }

    getWoOpStepRel(params: WoOpStepRelRequestDTO) {
        return this.angularDataService.getWoOpStepRel(params).pipe(
            map(response => response.body)
        )
    }

}