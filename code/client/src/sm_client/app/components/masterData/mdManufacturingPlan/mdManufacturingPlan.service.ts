// LINT_TAG 5E86D8C3165D23D4B44CAEF87B90990C49F22AF7D323E49B0F9215B264BAD458
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApplyPriorManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/applyPriorManufacturingPlanRequestDTO.model';
import { CancelManufacturingaPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cancelManufacturingaPlanRequestDTO.model';
import { GetManufacturingPlanReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getManufacturingPlanReportRequestDTO.model';
import { GetRouteCodeByPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRouteCodeByPlanRequestDTO.model';
import { GPlanApprTypeApprGrpListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanApprTypeApprGrpListRequestDTO.model';
import { GPlanningApprovalTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningApprovalTypeListRequestDTO.model';
import { GPlanningTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningTypeRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model';
import { RoutingDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/routingDataRequestDTO.model';
import { SaveUpdateManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateManufacturingPlanRequestDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateManufacturingPlan(params: SaveUpdateManufacturingPlanRequestDTO) {
        return this.angularDataService.saveUpdateManufacturingPlan(params).pipe(map(response => response.body ));
    }

    cancelManufacturingPlanRevision(params: CancelManufacturingaPlanRequestDTO) {
        return this.angularDataService.cancelManufacturingPlanRevision(params).pipe(map(response => response.body ));
    }

    applyPriorReleasedManufacturingPlan(params: ApplyPriorManufacturingPlanRequestDTO) {
        return this.angularDataService.applyPriorReleasedManufacturingPlan(params).pipe(map(response => response.body ));
    }

    getGPlanningTypeList(params: GPlanningTypeRequestDTO) {
        return this.angularDataService.getGPlanningTypeList(params).pipe(map(response => response.body ));
    }

    getPlanningApprovalTypeList(params: GPlanningApprovalTypeListRequestDTO) {
        return this.angularDataService.getPlanningApprovalTypeList(params).pipe(map(response => response.body ));
    }

    downloadMfgPlanReport( params: GetManufacturingPlanReportRequestDTO ) {
        return this.angularDataService.downloadMfgPlanReport(params);
    }

    getApprovalGroupRelationList(params: GPlanApprTypeApprGrpListRequestDTO) {
        return this.angularDataService.getGPlanApprovalGroupList(params).pipe(map(response => response.body ));
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.angularDataService.validatePermissionToDelete(params).pipe(map(response => response.body ));
    }

    updateManufacturingPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO){
        return this.angularDataService.updateManufacturingPlanForMfg(params).pipe(map(response => response.body ));
    }

    getManufacturingPlanRouteCode(params: GetRouteCodeByPlanRequestDTO){
        return this.angularDataService.getManufacturingPlanRouteCode(params).pipe(map(response => response.body ));
    }

    getRoutingData(params: RoutingDataRequestDTO){
        return this.angularDataService.getRoutingData(params).pipe(map(response => response.body ));
    }

}

