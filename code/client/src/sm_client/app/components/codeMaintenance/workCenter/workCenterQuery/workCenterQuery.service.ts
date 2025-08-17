'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { WorkCenterListRequestDTO } from "../../../../common/dataservice/dto/workCenterListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class WorkCenterQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    findWorkCenterList(params: WorkCenterListRequestDTO) {
        return this.angularDataService.findWorkCenterList(params).pipe(
          map(response => response.body)
        );
    }
}