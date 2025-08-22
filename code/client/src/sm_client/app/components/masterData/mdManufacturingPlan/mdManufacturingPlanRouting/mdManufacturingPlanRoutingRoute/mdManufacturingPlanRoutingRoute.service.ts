'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RoutingUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/routingUpdateRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanRoutingRouteService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateRouting(params: RoutingUpdateRequestDTO){
        return this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body));
    }

    addRouteToPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO){
        return this.angularDataService.addRouteToPlanForMfg(params).pipe(map(response => response.body ));
    }

} 

