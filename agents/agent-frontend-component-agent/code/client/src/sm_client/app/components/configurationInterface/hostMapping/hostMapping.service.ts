import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { UpdateHostOrganizationRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateHostOrganizationRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class HostMappingService {

    constructor(private angularDataService: AngularDataService) {};

    updateHostOrganizationForAgents(params: UpdateHostOrganizationRequestDTO) {
       return this.angularDataService.updateHostOrganizationForAgents(params).pipe(
        map(response => response.body)
       )
    }


}