import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAgentMaintenanceGridColumnsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridColumnsRequestDTO.model";
import { GetAgentMaintenanceGridDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridDataRequestDTO.model";
import { SaveAgentGridMaintenanceDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAgentGridMaintenanceDataRequestDTO.model";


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

    getAgentMaintenanceGridData(params: GetAgentMaintenanceGridDataRequestDTO) {
        return this.angularDataService.getAgentMaintenanceGridData(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentMaintenanceGridData(params: SaveAgentGridMaintenanceDataRequestDTO) {
        return this.angularDataService.saveAgentMaintenanceGridData(params).pipe(
            map(response => response.body)
        )
    }

    deleteAgentMaintenanceGridData(params: SaveAgentGridMaintenanceDataRequestDTO) {
        return this.angularDataService.deleteAgentMaintenanceGridData(params).pipe(
            map(response => response.body)
        )
    }
}