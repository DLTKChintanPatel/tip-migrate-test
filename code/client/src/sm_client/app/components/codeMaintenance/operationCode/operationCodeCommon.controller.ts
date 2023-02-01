// LINT_TAG DABD5A7B2EF3AE95814E48277B7D4A9D793D269FC3B0BABC1EFB14F789E7D49A
'use strict';
import $log from 'hlog';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import lodash from 'lodash';
import {UIRouter} from '@uirouter/angular';

import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';
import BaseComponentController from '../../baseComponent.controller';
import { OperationCodeService } from './operationCode.service';
import { OperationCodeDomain } from './operationCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlantemp.domain';
import { LoadLayoutRequestDTO } from '../../../common/dataservice/dto/loadLayoutRequestDTO.model';



export class OperationCodeCommonController extends  BaseComponentController  {
    isFromMfgPlan: boolean;
    mdManufacturingPlanDomain : MdManufacturingPlanDomain;
    
    // loadUILayout(params : LoadLayoutRequestDTO){
    //     super.loadUILayout(params);
    // }

  
    viewOnlyCheckForMfgPlan() {
        return this.isFromMfgPlan
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'I');
    }
   
   
}




