import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../../common/dataservice/dto/baseRequestDTO.model";
import { pwAdminRequestDTO } from "../../../common/dataservice/dto/pwAdminRequestDTO.model";
import { SaveWorkOrderDataRequestDTO } from "../../../common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { WorkOrderQueryRequestDTO } from "../../../common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderRequestDTO } from "../../../common/dataservice/dto/workOrderRequestDTO.model";




@Injectable({
    providedIn: 'root'
})
export class MdWorkOrderService {

    constructor(private angularDataService: AngularDataService) {}

    deleteWorkOrderData(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.deleteWorkOrderData(params).pipe(
            map(response => response.body)
        );
    }

    getWOQueryResult(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getWOQueryResult(params).pipe(
            map(response => response.body)
        );;
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );;
    }

    getSfeWorkOrderPriorityList(params: BaseRequestDTO) {
        return this.angularDataService.getSfeWorkOrderPriorityList(params).pipe(
            map(response => response.body)
        );;
    }

    saveOrUpdateWorkOrderData(params: SaveWorkOrderDataRequestDTO) {
        return this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(
            map(response => response.body)
        );;
    }

    getSFEPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSFEPwAdmin(params).pipe(
            map(response => response.body)
        );;
    }
}