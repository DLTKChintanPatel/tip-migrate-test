import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { TRIRoutingsOptions } from "src/sm_client/app/common/dataservice/domain/tRIRoutingsOptions.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitRiRoutingsDomain } from "../businessUnitRiRoutings.domain";
import { BusinessUnitRiRoutingsService } from "../businessUnitRiRoutings.service";
import { BusinessUnitRiRoutingsCommonController } from "../businessUnitRiRoutingsCommon.controller";
import { OptionsService } from "./options.service";

@Component({
    selector: 'options',
    templateUrl: "./options.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class OptionsComponent extends BusinessUnitRiRoutingsCommonController implements OnInit, OnDestroy {

    interfaceAgentOptionsData: TRIRoutingsOptions;
    queryData: ExtTRIRoutingsOptions;
    TRIRoutingsOptions: TRIRoutingsOptions;
    interfaceDBType: string[];

    constructor(private optionsService: OptionsService, businessUnitRiRoutingsService: BusinessUnitRiRoutingsService,
    public domain: BusinessUnitRiRoutingsDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("options", businessUnitRiRoutingsService, domain, businessSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'CANCEL_RI_ROUTINGS_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
            this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_RI_ROUTINGS_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_RI_ROUTINGS_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
            this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        });

    }
  
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        this.interfaceAgentOptionsData = {};
        this.queryData = {};
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.TRIRoutingsOptions = {};

        if (!objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions');
        }
        this.activate();

    }

    activate() {
        this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
    }

    addInterfaceProfile() {
        this.queryData = {};
        showModal("#interfaceProfileModal")
    }

    testConnection() {
        const params = {
            "dbConnUrl":      this.queryData.DbConnUrl,
            "schemaName":     this.queryData.SchemaName,
            "schemaPassword": this.queryData.SchemaPassword
        };

        this.optionsService.testDbConnection(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
               
                hideModal("#interfaceProfileModal")
            }
        });
    }

    editProfile(query) {
        this.queryData = query;
        showModal("#interfaceProfileModal");
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TRIRoutingsOptions = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        this.TRIRoutingsOptions.InterfaceDbType = this.queryData.InterfaceDbType;
        this.TRIRoutingsOptions.DbConnUrl = this.queryData.DbConnUrl;
        this.TRIRoutingsOptions.SchemaName = this.queryData.SchemaName;
        this.TRIRoutingsOptions.Password = this.queryData.SchemaPassword;
        if (this.queryData.HostProfileName) {
            this.TRIRoutingsOptions.HostProfileName = this.queryData.HostProfileName;
        }
        agentOptionsJson["TRIRoutingsOptions.Data"] = lodash.cloneDeep(this.TRIRoutingsOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);

        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.domain.agentData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };

        this.optionsService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // this.recordEdited = false;
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(data.agentInfo, 'agentOptions.tRiRoutingsOptions', {}));
                    this.queryData = lodash.cloneDeep(lodash.get(data.agentInfo, 'agentOptions.tRiRoutingsOptions', {}));
                    hideModal("#interfaceProfileModal")
                }
            });
    }
}

interface ExtTRIRoutingsOptions extends TRIRoutingsOptions {
    SchemaPassword?: string
}// Missing CommonModule export
