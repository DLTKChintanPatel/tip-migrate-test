import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { cloneDeep } from "lodash";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { UpdateHostOrganizationRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateHostOrganizationRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ConfigurationInterfaceDomain } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";
import { HostMappingService } from "./hostMapping.service";
import { WarehouseFilterItem } from "src/sm_client/app/common/dataservice/domain/warehouseFilterItem.model";
import { OrganizationFilterItem } from "src/sm_client/app/common/dataservice/domain/organizationFilterItem.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'host-mapping',
    templateUrl: './hostMapping.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule
    ],})
export class HostMappingComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    hostOrganization: string;
    inboundOptionsDataKey: string;
    outboundOptionsDataKey: string;
    gridAgentOrganizationIdContainer: string;
    gridAgentWarehouseIdContainer: string;
    mrpType: string;
    transactionOwner: string;
    plantCodes: string;
    NLCharsForOrgFilter: number;
    outboundTransactionHelpMsg: string;
    WarehouseID: string;
    CompanyID: string;
    organizations: OrganizationFilterItem[];
    warehouses: WarehouseFilterItem[];
    masterOrganizationCode: any;
    organizationList: OrganizationFilterItem[];
    warehouseList: WarehouseFilterItem[];
    gridAgentOrganizationConfig: TipGridConfig<any>;
    gridAgentWarehouseConfig: TipGridConfig<any>;

    constructor(private hostMappingService: HostMappingService, public domain: ConfigurationInterfaceDomain, tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, protected router: Router) {
        super("hostMapping",configurationInterfaceService,  domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.goBackToLogScreen();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOrganizationId();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
  
        this.hostOrganization = '';
      
        this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
        this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
        this.gridAgentOrganizationIdContainer = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_ORGANIZATION_ID_CONTAINER;
        this.gridAgentWarehouseIdContainer = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_WAREHOUSE_ID_CONTAINER;
        this.mrpType = '';
        this.transactionOwner = null;
        this.outboundTransactionHelpMsg = this.getVariMessage("SPECIFY_USER_ID_WITH_DEFAULT").replace("%1%", "'-1'");
        if (this.domain.originalGridData && this.domain.originalGridData.length) {
            this.getMappingKeyForOptions(this.domain.originalGridData[0]);
        }
        this.getOrganizationId();
    }

    getMappingKeyForOptions(agent: AgentInfoDTO) {
        this.mrpType = agent.mrpType;
        switch (agent.mrpType) {
            case 'ORACLE':
                this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
                this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
                break;
            case 'DELTEK':
                this.inboundOptionsDataKey = 'TDeltekToQAOptions.Data';
                this.outboundOptionsDataKey = 'TQAToDeltekOptions.Data';
                break;
            case 'SAP':
                this.inboundOptionsDataKey = 'TSAPOptions.Data';
                break;
            case 'D365':
                this.inboundOptionsDataKey = 'TD365ToQAOptions.Data';
                this.outboundOptionsDataKey = 'TQAToD365Options.Data';
                break;
            default:
                break;
        }
    }

    getOrganizationId() {
        const agent = this.domain.originalGridData[0];
        let outboundAgents = this.domain.originalGridData.filter(agentItem => agentItem.interfaceType.includes('QATO'));
        const outboundAgent = outboundAgents[0];
        let options: any  = this.getInterfaceOptions(agent, false);
        let outboundOptions: any = this.getInterfaceOptions(outboundAgent, true);

        this.hostOrganization = options.OrganizationID;
        this.NLCharsForOrgFilter = options.NLCharsForOrgFilter;
        this.WarehouseID = options.WarehouseID;
        this.CompanyID = options.CompanyID;
        this.organizations = options.Organizations;
        this.warehouses = options.Warehouses;
        this.masterOrganizationCode = options.MasterItemOrganization;
        this.plantCodes = options.plantCodes;
        this.transactionOwner = outboundOptions.TransactionOwner;
        if (agent.mrpType == 'DELTEK' || agent.mrpType == 'D365') {
            this.loadGridForDeltekOrD365();
        }
    }

    getInterfaceOptions(agent: AgentInfoDTO, isOutboundOnly: boolean) {
        let options = {};
        if(!agent) return options;
        if (agent.interfaceOptions[this.inboundOptionsDataKey] && !isOutboundOnly) {
            options = agent.interfaceOptions[this.inboundOptionsDataKey];
        } else if (agent.interfaceOptions[this.outboundOptionsDataKey]) {
            options = agent.interfaceOptions[this.outboundOptionsDataKey];
        }
        return options;
    }

    loadGridForDeltekOrD365() {
        this.organizations = this.organizations ? this.organizations : [];
        this.warehouses = this.warehouses ? this.warehouses : [];
        this.organizationList = cloneDeep(this.organizations.filter(row => row.RSTATUS != 'I'));
        this.warehouseList = cloneDeep(this.warehouses.filter(row => row.RSTATUS != 'I'));
        this.gridAgentOrganizationConfig = this.getGridAgentOrganizationConfig();
        this.gridAgentWarehouseConfig = this.getGridAgentWarehouseConfig();
    }

    setDataFromGridForDeltek() {
    }

    setDataForD365(agent: AgentInfoDTO) {
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);

        let agentOption: any = {};
        if (agentOptionsJson[this.inboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.inboundOptionsDataKey];
        } else if (agentOptionsJson[this.outboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.outboundOptionsDataKey];
        }
        agentOption.Organizations = this.organizationList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Organizations.push(...this.organizations.filter(row => row.RSTATUS == 'I'));
        agentOption.Warehouses = this.warehouseList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Warehouses.push(...this.warehouses.filter(row => row.RSTATUS == 'I'));
        agentOption.CompanyID = this.CompanyID;
        agentOption.NLCharsForOrgFilter = this.NLCharsForOrgFilter;

        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    setDataForOracle(agent: AgentInfoDTO) {
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        if (agent.interfaceType.includes('TOQA')) {
            agentOptionsJson["TOracleToQAOptions.Data"].OrganizationID = this.hostOrganization;
            agentOptionsJson["TOracleToQAOptions.Data"].MasterItemOrganization = this.masterOrganizationCode;
        } else if (agent.interfaceType.includes('QATO')) {
            agentOptionsJson["TQAToOracleOptions.Data"].OrganizationID = this.hostOrganization;
            agentOptionsJson["TQAToOracleOptions.Data"].TransactionOwner = this.transactionOwner;
        }

        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    setDataForDeltek(agent: AgentInfoDTO) {
        this.setDataFromGridForDeltek();
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        let agentOption: any = {};
        if (agentOptionsJson[this.inboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.inboundOptionsDataKey];
        } else if (agentOptionsJson[this.outboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.outboundOptionsDataKey];
        }
        agentOption.Organizations = this.organizationList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Organizations.push(...this.organizations.filter(row => row.RSTATUS == 'I'));
        agentOption.Warehouses = this.warehouseList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Warehouses.push(...this.warehouses.filter(row => row.RSTATUS == 'I'));
        agentOption.CompanyID = this.CompanyID;
        agentOption.NLCharsForOrgFilter = this.NLCharsForOrgFilter;

        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    setDataForSAP(agent: AgentInfoDTO) {
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson["TSAPOptions.Data"].plantCodes = this.plantCodes;
        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    getGridAgentOrganizationConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentOrganizationIdContainer);
        gridConfig.columns = [ { "dataField": 'FilterField', "caption": this.vari[0].ORGANIZATION_ID } ];
        gridConfig.height = 200;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    getGridAgentWarehouseConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentWarehouseIdContainer);
        gridConfig.columns = [ {
            "dataField": 'FilterField',
            "caption":   this.vari[0].WAREHOUSE_ID
        } ];
        gridConfig.height = 200;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    saveOrganizationId() {
        let paramList = this.domain.originalGridData.map(agent => {
            switch (this.mrpType) {
                case 'ORACLE':
                    return this.setDataForOracle(agent);
                case 'DELTEK':
                    return this.setDataForDeltek(agent);
                case 'SAP':
                    return this.setDataForSAP(agent);
                case 'D365':
                    return this.setDataForD365(agent);
                default:
                    break;
            }
        });

        let keySet = new Set();
        paramList = paramList.filter(agent => {
            if (keySet.has(agent.interfaceOptionsPk)) {
                return false;
            } else {
                keySet.add(agent.interfaceOptionsPk);
                return true;
            }
        });

        let params: UpdateHostOrganizationRequestDTO = {
            "agentList":    paramList,
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "serviceType":  this.domain.originalGridDataFromInterface.mrpType
        };
        return this.hostMappingService.updateHostOrganizationForAgents(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalGridData = data.agentInfoList;
                    this.goBackToLogScreen();
                }
            });
    }

    goBackToLogScreen() {
        this.domain.recordEdited = false;
        this.domain.hostOrganizationMapOpen = false;
        this.navigate(['/app/configurationinterface/agentlog']);
    }

}
