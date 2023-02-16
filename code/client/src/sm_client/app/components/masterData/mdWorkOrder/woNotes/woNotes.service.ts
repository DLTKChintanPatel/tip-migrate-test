import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WorkOrderNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class WONotesService {

    constructor(private angularDataService: AngularDataService) {};

    getWorkOrderNotes(params: WorkOrderNotesRequestDTO){
        return this.angularDataService.getWorkOrderNotes(params).pipe(
            map(response => response.body)
        );
    }

    updateWorkOrderNotes(params: WorkOrderNotesRequestDTO){
        return this.angularDataService.updateWorkOrderNotes(params).pipe(
            map(response => response.body)
        );
    }
    
}