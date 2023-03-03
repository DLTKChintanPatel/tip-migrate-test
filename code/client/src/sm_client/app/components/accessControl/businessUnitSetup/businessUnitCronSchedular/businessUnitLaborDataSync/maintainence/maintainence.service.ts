import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAgentMaintenanceGridColumnsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridColumnsRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class MaintainenceService {

    constructor(private angularDataService: AngularDataService) {};

    getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        )
    }

    getAgentMaintenanceGridColumns(params: GetAgentMaintenanceGridColumnsRequestDTO) {
        return this.angularDataService.getAgentMaintenanceGridColumns(params).pipe(
            map(response => response.body)
        )
    }
}