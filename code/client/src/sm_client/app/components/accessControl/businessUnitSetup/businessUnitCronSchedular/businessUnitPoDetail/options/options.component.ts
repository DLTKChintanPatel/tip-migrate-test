import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import * as lodash from 'lodash';
import { TPODetailOptions } from "src/sm_client/app/common/dataservice/domain/tPODetailOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitPoDetailDomain } from "../businessUnitPoDetail.domain";
import { BusinessUnitPoDetailService } from "../businessUnitPoDetail.service";
import { BusinessUnitPoDetailCommonController } from "../businessUnitPoDetailCommon.controller";
import { OptionsService } from "./options.service";

const AGENT_OPTION_KEY = 'TPODetailOptions.Data';
@Component({
    selector: 'options',
    templateUrl: "./options.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],    
})
export class OptionsComponent extends BusinessUnitPoDetailCommonController implements OnInit, OnDestroy {

    queryData: AgentInfoDTO;
    interfaceAgentOptionsData: TPODetailOptions;
    checkBoxValueChangeAfterNavigation: boolean;
    prevValue: boolean = null;

    constructor(private optionsService: OptionsService, businessUnitPoDetailService: BusinessUnitPoDetailService,
    public domain: BusinessUnitPoDetailDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("options", businessUnitPoDetailService, domain, businessSetupDomain, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();

        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};

        if (!objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData');
            this.prevValue = this.interfaceAgentOptionsData.ReprocessRouteCode;
            this.checkBoxValueChangeAfterNavigation = false;
        }

        this.subscribeToEventQueueService(this.domain, 'CANCEL_PO_DETAIL_CHANGES', () => {
            this.setRecord();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_PO_DETAIL_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_PO_DETAIL_CRON', () => {
              this.setRecord();
        });
    }
   
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord() {
        let optionsData: any = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
        // if(this.prevValue != optionsData.ReprocessRouteCode) {
        //     this.checkBoxValueChangeAfterNavigation = true;
        //  } else {
        //     this.checkBoxValueChangeAfterNavigation = false;
        //  }
        this.checkBoxValueChangeAfterNavigation = this.prevValue != optionsData.ReprocessRouteCode ? true : false;
        this.interfaceAgentOptionsData = optionsData;
        this.queryData = lodash.cloneDeep(this.domain.agentData);
    }

    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.optionsService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : {};
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }

    checkBoxValueChange() {
       if(!this.checkBoxValueChangeAfterNavigation) {
           this.valueChanged();
       }
       this.prevValue = this.interfaceAgentOptionsData.ReprocessRouteCode;
       this.checkBoxValueChangeAfterNavigation = false;
    }

}// Missing CommonModule export
