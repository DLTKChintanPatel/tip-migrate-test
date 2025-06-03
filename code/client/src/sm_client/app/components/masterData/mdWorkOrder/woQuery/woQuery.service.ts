import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class WOQueryService {

    constructor(private angularDataService: AngularDataService) {};

    getPreWOQueryData(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getPreWOQueryData(params).pipe(
            map(response => response.body)
        );
    }

    getWOQueryResult(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getWOQueryResult(params).pipe(
            map(response => response.body)
        );
    }
    getWOQueryResultWithPagination(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getWOQueryResultWithPagination(params).pipe(
            map(response => response.body)
        );
    }
    

}