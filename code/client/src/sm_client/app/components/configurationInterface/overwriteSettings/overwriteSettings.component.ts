import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GAgentOverwriteSettings } from "src/sm_client/app/common/dataservice/domain/gAgentOverwriteSettings.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { GetAgentOverwriteSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentOverwriteSettingsRequestDTO.model";
import { GetAgentOverwriteSettingsResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAgentOverwriteSettingsResponseDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ConfigurationInterfaceDomain } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";
import { overwriteSettingsService } from "./overwriteSettings.service";

@Component({
    selector: 'over-write-settings',
    templateUrl: './overwriteSettings.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class OverwriteSettingsComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    gridAgentOverwriteSettingsContainer: string;
    overwriteSettings: GAgentOverwriteSettings[];
    clonedOverwriteSettings: GAgentOverwriteSettings[];
    gridAgentOverwriteSettingsConfig: TipGridConfig<GAgentOverwriteSettings>;
    queryData: AgentInfoDTO;

    constructor(private overwriteSettingsService: overwriteSettingsService ,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, router: Router) {
        super("overwriteSettings",configurationInterfaceService,  domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.cancelOverwriteSettingsChanges();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOverwriteSettings();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
       
        this.userData = this.angularDataService.getUser().getUserData();
        this.queryData = {};
        this.gridAgentOverwriteSettingsContainer = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_OVERWRITE_SETTINGS_CONTAINER;
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (stateParams.agentData) {
            this.queryData = stateParams.agentData;
        } else if (!objectIsEmpty(this.domain.currentSelectedAgent)) {
            // Bug 2446457: tab [routerLink] navigations don't pass state — fall back to domain
            this.queryData = lodash.cloneDeep(this.domain.currentSelectedAgent);
        }
      
        this.overwriteSettings = [];
        this.clonedOverwriteSettings = [];
        this.getOverWriteSettings();
        this.gridAgentOverwriteSettingsConfig = this.getGridAgentOverwriteSettingsConfig();
    }

    getOverWriteSettings() {
        if (this.queryData.interfaceType) {
            let params: GetAgentOverwriteSettingsRequestDTO = {
                "interfaceType": this.queryData.interfaceType,
                "agentType":     this.queryData.agentType,
                "businessUnit":  this.queryData.businessUnit,
                "mrpType":       this.queryData.mrpType
            };
            this.overwriteSettingsService.getAgentOverwriteSettings(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.clonedOverwriteSettings = data.overwriteSettings ? data.overwriteSettings : [];
                        this.cancelOverwriteSettingsChanges();
                    }
                });
        }
    }

    getGridAgentOverwriteSettingsConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentOverwriteSettingsContainer);
        gridConfig.columns = this.overwriteSettingsService.getGridAgentOverwriteSettingsColumns(this.lang());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly && !this.domain.disableAgent,
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    cancelOverwriteSettingsChanges() {
        this.overwriteSettings = lodash.cloneDeep(this.clonedOverwriteSettings);
        this.domain.recordEdited = false;
    }

    saveOverwriteSettings() {
       
        let params: GetAgentOverwriteSettingsResponseDTO = {
            "overwriteSettings": this.overwriteSettings,
            "interfaceType":     this.queryData.interfaceType,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.queryData.businessUnit,
            "mrpType":           this.queryData.mrpType
        };
        return this.overwriteSettingsService.saveAgentOverwriteSettings(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.clonedOverwriteSettings = data.overwriteSettings ? data.overwriteSettings : [];
                    this.cancelOverwriteSettingsChanges();
                }
            });
    }

}// Missing CommonModule export
