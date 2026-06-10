import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ValueChangedEvent } from "devextreme/ui/text_box";
import * as lodash from 'lodash';
import { AppEvent } from "src/sm_client/app/appEvent/event.class";
import { ActiveDirectoryAndDatabaseFieldMap } from "src/sm_client/app/common/dataservice/domain/activeDirectoryAndDatabaseFieldMap.model";
import { ActiveDirectoryConnectionTestReqDTO } from "src/sm_client/app/common/dataservice/dto/activeDirectoryConnectionTestReqDTO.model";
import { ActiveDirectoryStgTableMapReqDTO } from "src/sm_client/app/common/dataservice/dto/activeDirectoryStgTableMapReqDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { Router } from '@angular/router';import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmptyString, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitDTOExt } from "../../accessControl/businessUnitSetup/businessUnitSetup.domain";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { NotificationTemplateFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";
import { OptionsService } from "./options.service";

@Component({
    selector: 'options',
    templateUrl: './options.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class OptionsComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    queryData: any;
    interfaceAgentOptionsData: any;
    outboundAgentOptionsData: any;
    currentBuRecord: BusinessUnitDTOExt;
    mutateCurrentBuRecord: BusinessUnitDTOExt;
    inboundOptionsDataKey: string;
    outboundOptionsDataKey: string;
    gridAgentWipOperationContainer: string;
    sapVendorGridContainer: string;
    activeDirectoryAgentDBMappingGridGenName: string;
    activeDirectoryAgentDBMappingGridContainer: string;
    updateSendComplete: boolean;
    gridAgentWipOperationConfig: TipGridConfig<any>;
    sapVendorGridConfig: TipGridConfig<any>;
    activeDirectoryAgentDBMappingGridConfig: TipGridConfig<ActiveDirectoryAndDatabaseFieldMap>;
    isOra: boolean;
    StartDateForOra:  Date;
    isDeltek: boolean;
    StartDateForDeltek: Date;
    origReceverOutTransactionOption: any;
    sapVendorOptionAdd: boolean;
    interfaceServer: string[];
    sapVendorOptionEdit: boolean;
    sapVendorOptionEditIndex: number;
    activeDirectoryAttributesList: string[];
    radioItems: {id: string, text: string}[];

    @ViewChild(GridComponent) gridAgentWipOperation: GridComponent;
    @ViewChild(GridComponent) sapVendorGrid: GridComponent;
    @ViewChild(GridComponent) activeDirectoryAgentDBMappingGrid: GridComponent;

    notificationFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationFindForm.componentSetter(element);
    }

    constructor(private optionsService: OptionsService,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, router: Router) {
        super("options",configurationInterfaceService,  domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'OPTIONS', (data) => {
            this.queryData = data as ExtAgentInfoDTO;
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
            this.outboundAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);
            this.currentBuRecord = lodash.cloneDeep(this.mutateCurrentBuRecord);
            this.formatPropertiesForUI();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOptionsData();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
        this.userData = this.angularDataService.getUser().getUserData();
        this.queryData = {};
        this.outboundAgentOptionsData = {};
        this.interfaceAgentOptionsData = {}
        this.gridAgentWipOperationContainer = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_WIP_OPERATION_CONTAINER;
        this.sapVendorGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_SAP_VENDOR_CONTAINER;
        this.activeDirectoryAgentDBMappingGridGenName = GRID_CONTAINERS_GENERIC_NAMES.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_GENERIC_NAME;
        this.activeDirectoryAgentDBMappingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_CONTAITER;
        this.updateSendComplete = false;
        this.radioItems = [ {
                            "text": this.lang().ASSIGN,
                            "id":   'A'
                        }, {
                            "text": this.lang().UNASSIGN,
                            "id":   'U'
                        } ],
        this.getActiveRecords();
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (stateParams) { 
            this.queryData = lodash.get(stateParams, "agentData", {});
            // Bug 2446457: tab [routerLink] navigations don't pass state — fall back to domain
            if (objectIsEmpty(this.queryData) && !objectIsEmpty(this.domain.currentSelectedAgent)) {
                this.queryData = lodash.cloneDeep(this.domain.currentSelectedAgent);
            }
            this.mutateCurrentBuRecord = lodash.get(stateParams, "currentBuRecord", {});
            this.currentBuRecord = lodash.cloneDeep(this.mutateCurrentBuRecord);
            this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
            this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
            this.isOra = false;
            this.isDeltek = false;
       
            if (!objectIsEmpty(this.queryData)) {
                switch (this.queryData.mrpType) {
                    case 'ORACLE':
                        this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
                        this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
                        this.isOra = true;
                        break;
                    case 'DELTEK':
                        this.inboundOptionsDataKey = 'TDeltekToQAOptions.Data';
                        this.outboundOptionsDataKey = 'TQAToDeltekOptions.Data';
                        this.isDeltek = true;
                        break;
                    case 'TIPQA':
                        this.inboundOptionsDataKey = 'THostToQAOptions.Data';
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
                console.log(JSON.stringify(this.queryData));
            }
            if(!objectIsEmpty(this.queryData)) {
                if (!objectIsEmpty(this.queryData) && (this.queryData.interfaceOptions)  && (this.queryData.interfaceOptions[this.inboundOptionsDataKey])) {
                    this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
                    if (this.queryData.mrpType == 'ORACLE') {
                        this.interfaceAgentOptionsData.SNAssignTransTypeList = this.interfaceAgentOptionsData.SNAssignTransTypeList || [];
                    }
                    if (this.queryData.mrpType == 'SAP') {
                        this.interfaceAgentOptionsData.commodityLanguage = this.interfaceAgentOptionsData.commodityLanguage || "E";
                        this.interfaceAgentOptionsData.itemMasterLanguage = this.interfaceAgentOptionsData.itemMasterLanguage || "E";
                        this.interfaceAgentOptionsData.allowablePersonnelType = this.interfaceAgentOptionsData.allowablePersonnelType || "P";
                    }
                }
                if (!objectIsEmpty(this.queryData) && (this.queryData.interfaceOptions)  && (this.queryData.interfaceOptions[this.outboundOptionsDataKey])) {
                    this.outboundAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);
                }
                
                if (this.queryData.mrpType == 'TIPQA' && this.queryData.agentType == 'Personnel') {
                    if(!this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj) {
                        this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj = {};
                    }
                    this.populateActiveDirectoryDatabaseMapping();
                    this.getActiveDirectoryAttributesList();
                }

            }

            this.formatPropertiesForUI();
        }
        
        this.gridAgentWipOperationConfig = this.getGridAgentWipOperationConfig();
        this.sapVendorGridConfig = this.getSAPVendorGridConfig();
        this.activeDirectoryAgentDBMappingGridConfig = this.getActiveDirectoryPersonnelDataBaseMapGridConfig();
    }

    formatPropertiesForUI() {
        if (this.isOra) {
            if (this.interfaceAgentOptionsData && this.interfaceAgentOptionsData.StartDate) {
                // this.StartDateForOra =  new Date(this.interfaceAgentOptionsData.StartDate);
                this.StartDateForOra =  (this.interfaceAgentOptionsData.StartDate);
            } else {
                this.StartDateForOra = null;
            }
        }
        if (this.isDeltek) {
            if (this.interfaceAgentOptionsData && this.interfaceAgentOptionsData.StartDate) {
                // this.StartDateForDeltek =  new Date(this.interfaceAgentOptionsData.StartDate);
                this.StartDateForDeltek =  new Date(this.interfaceAgentOptionsData.StartDate);
            } else {
                this.StartDateForDeltek = null;
            }
        }
    }

    formatPropertiesForAPI() {
        if (this.isOra) {
            if (this.StartDateForOra) {
                this.interfaceAgentOptionsData.StartDate =  dateToFrmtDate(this.StartDateForOra);
            } else {
                this.interfaceAgentOptionsData.StartDate = '';
            }
        }
        if (this.isDeltek) {
            if (this.StartDateForDeltek) {
                this.interfaceAgentOptionsData.StartDate = dateToFrmtDate(this.StartDateForDeltek);
            } else {
                this.interfaceAgentOptionsData.StartDate = '';
            }
        }
    }

    getGridAgentWipOperationConfig() {
   
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentWipOperationContainer);
        gridConfig.columns = this.optionsService.getGridAgentWipOperationColumns(this.lang(), this);
        gridConfig.height = 200;

        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = (e) => {
            e.data.RSTATUS = 'A';
            //@TODO need to find a better solution after release
            this.interfaceAgentOptionsData.SNAssignTransTypeList = e.component.getDataSource().items();
            this.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = (e) => {
            this.interfaceAgentOptionsData.SNAssignTransTypeList = e.component.getDataSource().items();
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = (e) => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    saveOptionsData() {
        if (this.queryData.agentType == 'Vendor' && this.queryData.mrpType == 'ORACLE') {
            return this.saveVendor();
        }
   
        let agentOptionsString = this.queryData.interfaceOptionsString;
        let agentOptionsJson = {};
        if (agentOptionsString != null && agentOptionsString != undefined && agentOptionsString != "") {
            agentOptionsJson = JSON.parse(agentOptionsString);
        }

        let allowedSnColumns = [ 'InvOrg',
            'WIPOperation',
            'WIPTransType',
            'SNAssignOperation',
            'RSTATUS'
    ];

        let allowedSAPVendorColumns = [ "companyCode", "purchasingOrganization" ];
        this.formatPropertiesForAPI();
        if (!objectIsEmpty(this.interfaceAgentOptionsData) && this.queryData.mrpType == 'ORACLE' && this.interfaceAgentOptionsData.SNAssignTransTypeList) { //// ............
            this.interfaceAgentOptionsData.SNAssignTransTypeList = this.mapToAllowedColumns(this.interfaceAgentOptionsData.SNAssignTransTypeList, allowedSnColumns);
            agentOptionsJson[this.inboundOptionsDataKey] = this.interfaceAgentOptionsData;
        }

        if (!objectIsEmpty(this.interfaceAgentOptionsData)) {
            agentOptionsJson[this.inboundOptionsDataKey] = this.interfaceAgentOptionsData;
        }
        if (!objectIsEmpty(this.outboundAgentOptionsData)) {
            agentOptionsJson[this.outboundOptionsDataKey] = this.outboundAgentOptionsData;
        }
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":    this.queryData.agentStatusPk,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit,
            "interfaceOptions": agentOptionsString,
            "updateSchedule":   false,
            "updateOptions":    true
        };
        this.optionsService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    lodash.merge(this.queryData, data.agentInfo);
                    this.domain.currentSelectedAgent = lodash.cloneDeep(this.queryData);
                    let index = this.domain.originalGridData.findIndex(row => row.agentStatusPk == this.queryData.agentStatusPk);

                    if (index != -1) {
                        this.domain.originalGridData[index] = data.agentInfo;
                    }
                    if (!objectIsEmpty(this.queryData.interfaceOptions[this.inboundOptionsDataKey]) && !objectIsEmpty(data.agentInfo.interfaceOptions.oracleToQAOptionsData)) {
                        this.queryData.interfaceOptions[this.inboundOptionsDataKey].SNAssignTransTypeList = data.agentInfo.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList;
                    }

                    if (!objectIsEmpty(this.queryData.interfaceOptions[this.inboundOptionsDataKey]) && !objectIsEmpty(data.agentInfo.interfaceOptions[this.inboundOptionsDataKey])) {
                        this.queryData.interfaceOptions[this.inboundOptionsDataKey].vendorOrganizationList = data.agentInfo.interfaceOptions[this.inboundOptionsDataKey].vendorOrganizationList;
                    }

                    if (!objectIsEmpty(this.queryData.interfaceOptions.oracleToQAOptionsData) && !objectIsEmpty(data.agentInfo.interfaceOptions.oracleToQAOptionsData)) {
                        this.queryData.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList = data.agentInfo.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList;
                    }
                    this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
                    this.outboundAgentOptionsData = lodash.cloneDeep(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);

                    this.domain.originalGridData.forEach((agent)=> {
                        if (agent.interfaceOptions == this.queryData.interfaceOptions) {
                            agent.interfaceOptions = this.queryData.interfaceOptions;
                            agent.interfaceOptions = this.queryData.interfaceOptions;
                        }
                    });

                    if (this.updateSendComplete) {
                        //this.domain.currentBuRecord.sendOnlyCompletedReceiver = 'T';
                        this.currentBuRecord.sendOnlyCompletedReceiver = 'T';
                        this.mutateCurrentBuRecord.sendOnlyCompletedReceiver = 'T';
                    }
                    this.formatPropertiesForUI();
                    if (this.queryData.mrpType == 'TIPQA' && this.queryData.agentType == 'Personnel') {
                        this.getActiveDirectoryAttributesList();
                    }

                    if (this.queryData.mrpType == 'SAP' && this.queryData.agentType == 'Vendor') {
                        this.setVendorOptionsToVendorApprovalAgent(this.queryData.interfaceOptions);
                    }
                }
            });
    }

    mapToAllowedColumns(list, allowedColumns) {
        list = list.map(row => {
            let newObj = {};
            allowedColumns.forEach(col => {
                newObj[col] = row[col];
            });
            return newObj;
        });
        return list;
    }

    saveVendor() {
        let params: UpdateAgentStatusViewRequestDTO = {
            "updateVendorOptions":     true,
            "oraVendorSupplierOnly":   this.currentBuRecord.oraVendorSupplierOnly,
            "oraPurchaseSupplierOnly": this.currentBuRecord.oraPurchaseSupplierOnly,
            "oraDeleteSupplier":       this.currentBuRecord.oraDeleteSupplier,
            "currentBusinessUnit":     this.currentBuRecord.businessUnit,
            "businessUnit":            this.domain.originalGridDataFromInterface.businessUnit
        };
        return this.optionsService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    lodash.merge(this.mutateCurrentBuRecord, data.currentBusinsessUnit);
                    this.currentBuRecord = lodash.cloneDeep(this.mutateCurrentBuRecord);
                }
            });
    }

    getActiveRecords() {
        this.getServerInfo();
    }

    getServerInfo() {
        this.optionsService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
            } else {
                this.interfaceServer = [];
            }
           
        });
    }

    openNotificationTemplateFind() {
       this.notificationFindForm.loadComponent().then(element => {
        element.showFindForm();
       })
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.interfaceAgentOptionsData.EmailTemplateWoRoute = template.description;
            this.valueChanged();
        }
    }

    showReceiverOutDeliverWarning() {
        this.updateSendComplete = false;
        this.origReceverOutTransactionOption = this.outboundAgentOptionsData.TransactionOption;
        if (this.currentBuRecord.sendOnlyCompletedReceiver == 'F') {
            let warningMessage = this.getVariMessage('SEND_ONLY_COMPLETED_RECEIVER_WARNING').replace('%1%', this.lang().SEND_ONLY_COMPLETED_RECEIVER);
            
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
                
            })
        }
    }

    clickWarningYes() {
        this.updateSendComplete = true;
       
    }

    clickWarningNo() {
        this.updateSendComplete = false;
        this.outboundAgentOptionsData.TransactionOption = this.origReceverOutTransactionOption;
        this.domain.recordEdited = false;
       
    }

    getSAPVendorGridConfig() {
    
        let gridConfig = GridComponent.getGridDefaultConfig(this.sapVendorGridContainer);
        gridConfig.columns = this.optionsService.getSAPVendorGridColumns(this.lang(), this);
        gridConfig.height = 200;
       
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };

        gridConfig.onRowInserted = (e) => {
            this.domain.recordEdited = true;
            this.clearSAPVendorOptionFlags();
        };
        gridConfig.onRowRemoved = (e) => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = (e) => {
            this.domain.recordEdited = true;
            this.clearSAPVendorOptionFlags();
        };
        gridConfig.onEditCanceled = (e) => {
            this.clearSAPVendorOptionFlags();
        }
        gridConfig.onInitNewRow = (e) => {
            this.sapVendorOptionAdd = true;
        };
        gridConfig.onEditingStart = (e) => {
            this.sapVendorOptionEdit = true;
            this.sapVendorOptionEditIndex = e.component.getRowIndexByKey(e.data);
        };
        return gridConfig;
    }

    validateSAPVendorOptionPurchasingOrg(params) {
        if (isNullOrEmptyString(params.data.purchasingOrganization)) {
            params.rule.message = this.lang().BLANK_PURCHASING_ORGANIZATION;
            return false;
        }
        return this.validateSAPVendorOptionRow(params);
    }

    validateSAPVendorOptionCompanyCode(params) {
        if (isNullOrEmptyString(params.data.companyCode)) {
            params.rule.message = this.lang().BLANK_COMPANY_CODE;
            return false;
        }
        return this.validateSAPVendorOptionRow(params);
    }

    validateSAPVendorOptionRow(params) {
        let dupIndex = -1;
        let currentGridList = this.interfaceAgentOptionsData.vendorOrganizationList;
        let hasVal = currentGridList.some((element) => {
            return element.purchasingOrganization == params.data.purchasingOrganization
                    && element.companyCode == params.data.companyCode;
        });
        if (this.sapVendorOptionEdit) {
            dupIndex = currentGridList.findIndex((element) => {
                return element.purchasingOrganization == params.data.purchasingOrganization
                    && element.companyCode == params.data.companyCode;
            });
        }
        if (hasVal && (this.sapVendorOptionAdd
            || (this.sapVendorOptionEdit && dupIndex != -1 && dupIndex != this.sapVendorOptionEditIndex))) {
            params.rule.message = this.lang().DUPLICATE_SAP_VENDOR_OPTION;
            return false;
        }
        return true;
    }

    clearSAPVendorOptionFlags() {
        this.sapVendorOptionAdd = false;
        this.sapVendorOptionEdit = false;
    }

    getActiveDirectoryPersonnelDataBaseMapGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.activeDirectoryAgentDBMappingGridContainer);
        gridConfig.columns = this.optionsService.getActiveDirectoryPersonnelDBMapGridColumns(this.lang(), this, !this.screenIsViewOnly);
        gridConfig.height = 500;
      
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly
        };
        gridConfig.onRowUpdated = (e) => {
            this.domain.recordEdited = true;
        };
        gridConfig.onCellClick = (e) => {
            this.changeSelectedRow(e.data);
        };
        return gridConfig;
    }

    changeSelectedRow(currentSelectedRecord: ActiveDirectoryAndDatabaseFieldMap) {
        if (!currentSelectedRecord) {
            return;
        }
        let dataGrid = this.activeDirectoryAgentDBMappingGrid.getGridInstance();
        dataGrid.selectRows([currentSelectedRecord], false);
    }

    populateActiveDirectoryDatabaseMapping() {
        let params: ActiveDirectoryStgTableMapReqDTO = {
            "businessUnit":                           this.userData.businessUnit,
            "agentName":                              "Personnel",
            "activeDirectoryAndDatabaseFieldMapList": this.interfaceAgentOptionsData.ActiveDirDatabaseFieldMapForPersonnel
        };
        this.optionsService.getStgTableColumnsAndActiveDirMapping(params).subscribe((data) => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.interfaceAgentOptionsData.ActiveDirDatabaseFieldMapForPersonnel = data.activeDirectoryAndDatabaseFieldMapList;
            }
        });
    }

    testActiveDirectoryConnection() {
        const params: ActiveDirectoryConnectionTestReqDTO = {
            "activeDirectoryConfigurationObj": this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj
        };

        this.optionsService.testActiveDirectoryConnection(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getActiveDirectoryAttributesList() {
        const params: ActiveDirectoryConnectionTestReqDTO = {
            "activeDirectoryConfigurationObj": this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj
        };

        this.optionsService.getActiveDirectoryAttributesList(params).subscribe(data => {
            if (!data.message) {
                this.activeDirectoryAttributesList = data.activeDirectoryAttributesList;
            }
        });
    }

    radioGroupValueChanged(e: ValueChangedEvent, options: any) {
        options.setValue(e.value);
    }

    activeDirValueChanged(e: ValueChangedEvent, options: any) {
        options.setValue(e.value);
    }

}// Missing CommonModule export
