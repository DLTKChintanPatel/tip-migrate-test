import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class BusinessUnitOutboundInterfaceService {
    constructor(private angularDataService: AngularDataService) {};

    getSendCompleteInspectionEnabled(params: BaseRequestDTO) {
        return this.angularDataService.getSendCompleteInspectionEnabled(params).pipe(
            map(response => response.body)
        )
    }
}