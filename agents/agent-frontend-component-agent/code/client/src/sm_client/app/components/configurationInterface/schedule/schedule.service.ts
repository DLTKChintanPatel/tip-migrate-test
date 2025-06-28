import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class ScheduleService {

    constructor(private angularDataService: AngularDataService) {};

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(
            map(response => response.body)
        )
    }

    getAgentInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.getAgentInfo(params).pipe(
            map(response => response.body)
        )
      }

      saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
      }

      getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        )
      }

}