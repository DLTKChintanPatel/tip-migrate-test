import { Component, OnInit, OnDestroy } from "@angular/core";
import lodash from "lodash";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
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
    templateUrl: "./options.html"
})
export class OptionsComponent extends BusinessUnitPoDetailCommonController implements OnInit, OnDestroy {

    queryData: AgentInfoDTO;
    interfaceAgentOptionsData: any;
    

    constructor(private optionsService: OptionsService, businessUnitPoDetailService: BusinessUnitPoDetailService,
    public domain: BusinessUnitPoDetailDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService) {
        super("options", businessUnitPoDetailService, domain, businessSetupDomain, tipSharedService);
    }
    
    ngOnInit(): void {
        super.onInit();

        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};

        if (!objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData');
        }

        this.subscribeToEventQueueService(this.domain, 'CANCEL_PO_DETAIL_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_PO_DETAIL_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_PO_DETAIL_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
    }
   
    ngOnDestroy(): void {
        super.onDestroy();
    }



    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : [];
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }

}