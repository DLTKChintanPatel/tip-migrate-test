import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { WorkOrderNotesRequestDTO } from "../../../../common/dataservice/dto/workOrderNotesRequestDTO.model";
import { WorkOrderNotesResponseDTO } from "../../../../common/dataservice/dto/workOrderNotesResponseDTO.model";

@Injectable({
    providedIn: 'root'
})
export class WONotesService {

    constructor(private angularDataService: AngularDataService) {};

    getWorkOrderNotes(params: WorkOrderNotesRequestDTO): Observable<WorkOrderNotesResponseDTO> {
        return this.angularDataService.getWorkOrderNotes(params).pipe(
            map(response => response.body)
        );
    }

    updateWorkOrderNotes(params: WorkOrderNotesRequestDTO): Observable<WorkOrderNotesResponseDTO> {
        return this.angularDataService.updateWorkOrderNotes(params).pipe(
            map(response => response.body)
        );
    }
    
}