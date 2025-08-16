import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../../../../common/dataservice/dto/baseRequestDTO.model";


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