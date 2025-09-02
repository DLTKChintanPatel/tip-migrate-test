import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InternalCustSerialNumRelQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SerialNumAssignmentsQueryService {
    
    constructor(private angularDataService: AngularDataService) {
    }

    getSerialNumberAssignmentsQueryResult(params: InternalCustSerialNumRelQueryRequestDTO) {
        return this.angularDataService.getSerialNumberAssignmentsQueryResult(params).pipe(map(response => response.body ));
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(map(response => response.body ));
    }
}

