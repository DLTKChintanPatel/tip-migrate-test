// LINT_TAG CCB968C33B33148A562875900F64460F895D20530248FC551443C13E56D10C8A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
// TODO: Add the missing module type components when they are migrated.
// import { openAccessControlModule } from '../../../common/moduleSetup/accessControlModule/accessControlModule.controller';
// import { openNonConformanceModule } from "../../../common/moduleSetup/nonConformanceModule/nonConformanceModule.controller";
// import { openReceivingInspectionModule } from '../../../common/moduleSetup/receivingInspectionModule/receivingInspectionModule.controller';
// import { openCorrectiveActionModule } from '../../../common/moduleSetup/correctiveActionModule/correctiveActionModule.controller';
// import { openComplaintHandlingModule } from '../../../common/moduleSetup/complaintHandlingModule/complaintHandlingModule.controller';
// import { openAuditManagementModule } from '../../../common/moduleSetup/auditManagementModule/auditManagementModule.controller';
// import { openDocumentManagementModule } from '../../../common/moduleSetup/documentManagementModule/documentManagementModule.controller';
// import { openSupplierRatingModule } from '../../../common/moduleSetup/supplierRatingModule/supplierRatingModule.controller';
// import { openTrainingManagementModule } from '../../../common/moduleSetup/trainingManagementModule/trainingManagementModule.controller';
// import { openSerialNumberModule } from '../../../common/moduleSetup/serialNumberModule/serialNumberModule.controller';
// import { openInProcessInspectionModule } from '../../../common/moduleSetup/inProcessInspectionModule/inProcessInspectionModule.controller';
// import { openStatisticalProcessControlModule } from '../../../common/moduleSetup/statisticalProcessControlModule/statisticalProcessControlModule.controller';
// import { openGageAndToolModule } from '../../../common/moduleSetup/gageAndToolModule/gageAndToolModule.controller';
// import { openShopFloorExecutionModule } from '../../../common/moduleSetup/shopFloorExecutionModule/shopFloorExecutionModule.controller';
// import { openTemperatureControlledInventoryModule } from '../../../common/moduleSetup/temperatureControlledInventoryModule/temperatureControlledInventoryModule.controller';
// import { openMasterDataModule } from '../../../common/moduleSetup/masterDataModule/masterDataModule.controller';
// import { openAdvProductQualityModule } from '../../../common/moduleSetup/advProductQualityModule/advProductQualityModule.controller';
// import { openRiskManagementModule } from '../../../common/moduleSetup/riskManagementModule/riskManagementModule.controller';
// import { openFailureModeEffectsModule } from '../../../common/moduleSetup/failureModeEffectsModule/failureModeEffectsModule.controller';
// import { openChangeManagementModule } from '../../../common/moduleSetup/changeManagementModule/changeManagementModule.controller';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { MenuItemAccessCommonController } from '../../menuItemAccess/menuItemAccessCommon.controller';
import { MenuItemAccessDetailsService } from './menuItemAccessDetails.service';
import { MenuItemAccessDomain } from '../../menuItemAccess/menuItemAccess.domain';
import { MenuItemAccessService } from '../../menuItemAccess/menuItemAccess.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { UIRouter } from '@uirouter/core';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { AcMenuItemDTO } from 'src/sm_client/app/common/dataservice/dto/acMenuItemDTO.model';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { AccessControlModuleComponent } from '../../../common/moduleSetupAngular/accessControlModule/accessControlModule.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AdvProductQualityModuleComponent } from '../../../common/moduleSetupAngular/advProductQualityModule/advProductQualityModule.components';
import { AuditManagementModuleComponent } from '../../../common/moduleSetupAngular/auditManagementModule/auditManagementModule.component';
import { ChangeManagementModuleComponent } from '../../../common/moduleSetupAngular/changeManagementModule/changeManagementModule.component';
import { ComplaintHandlingModuleComponent } from '../../../common/moduleSetupAngular/complaintHandlingModule/complaintHandlingModule.component';
import { CorrectiveActionModuleComponent } from '../../../common/moduleSetupAngular/correctiveActionModule/correctiveActionModule.component';
import { DocumentManagementModuleComponent } from '../../../common/moduleSetupAngular/documentManagementModule/documentManagementModule.component';
import { FailureModeEffectsModuleComponent } from '../../../common/moduleSetupAngular/failureModeEffectsModule/failureModeEffectsModule.component';
import { TrainingManagementModuleComponent } from '../../../common/moduleSetupAngular/trainingManagementModule/trainingManagementModule.component';
import { TemperatureControlledInventoryModuleComponent } from '../../../common/moduleSetupAngular/temperatureControlledInventoryModule/temperatureControlledInventoryModule.component';
import { SupplierRatingModuleComponent } from '../../../common/moduleSetupAngular/supplierRatingModule/supplierRatingModule.component';
import { StatisticalProcessControlModuleComponent } from '../../../common/moduleSetupAngular/statisticalProcessControlModule/statisticalProcessControlModule.component';
import { ShopFloorExecutionModuleComponent } from '../../../common/moduleSetupAngular/shopFloorExecutionModule/shopFloorExecutionModule.component';
import { element } from 'angular';
import { RiskManagementModuleComponent } from '../../../common/moduleSetupAngular/riskManagementModule/riskManagementModule.component';
import { GageAndToolModuleComponent } from '../../../common/moduleSetupAngular/gageAndToolModule/gageAndToolModule.component';
import { InProcessInspectionModuleComponent } from '../../../common/moduleSetupAngular/inProcessInspectionModule/inProcessInspectionModule.component';
import { MasterDataModuleComponent } from '../../../common/moduleSetupAngular/masterDataModule/masterDataModule.component';
import { NonConformanceModuleComponent } from '../../../common/moduleSetupAngular/nonConformanceModule/nonConformanceModule.component';
import { SerialNumberModuleComponent } from '../../../common/moduleSetupAngular/serialNumberModule/serialNumberModule.component';
import { ReceivingInspectionModuleComponent } from '../../../common/moduleSetupAngular/receivingInspectionModule/receivingInspectionModule.component';

export interface ExtendedAcMenuItemDTO extends AcMenuItemDTO {
    level?: number;
}

@Component({
	selector: 'menu-item-access-details',
	templateUrl: './menuItemAccessDetails.html'
  })
export class MenuItemAccessDetails extends MenuItemAccessCommonController implements OnInit, OnDestroy, AfterViewInit {
    defaultAccessType: string;
    viewonlyAccessType: string;
    uiRouter: UIRouter;
    menuItemAccessListGridCanEdit: boolean;
    menuItemAccessListGridContainer: string;
    menuItemAccessListGenericName: string;
    menuTypeDefinition: {[key: string]: string};
    accessTypes: {[key: string]: string}[];
    accessTypeOptions: BasicDropdownElement[];
    viewonlysecgrp: boolean;
    showSqlQueryOnReport: boolean;
    currentRecordIndex: number;
    menuItemAccessListGridConfig: TipGridConfig<ExtendedAcMenuItemDTO>;
    unChangedMenuItemAccessData: ExtendedAcMenuItemDTO[];
    menuItemAccessGridData: ExtendedAcMenuItemDTO[];
    currentGridResults: ExtendedAcMenuItemDTO[];
    currentSelectedMenuItemAccessRecord: ExtendedAcMenuItemDTO;
    originalMenuItemAccessRecord: ExtendedAcMenuItemDTO;
    gridSettings: any;
    warningNoStockroom: string;
    menuItemAccessGridHelper: GridHelper;
    menuItemAccessGridDataSource: TipGridDataSource<ExtendedAcMenuItemDTO>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("MenuItemAccessReportModal") MenuItemAccessReportModal: ElementRef;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    accessControlModule = new LazyLoadedChildHelper<AccessControlModuleComponent>();
    @ViewChild(AccessControlModuleComponent) set accessControlModuleInit(element: AccessControlModuleComponent) {
        this.accessControlModule.componentSetter(element);
    }

    advProductQualityModule = new LazyLoadedChildHelper<AdvProductQualityModuleComponent>();
    @ViewChild(AdvProductQualityModuleComponent) set advProductQualityModuleInit(element: AdvProductQualityModuleComponent) {
        this.advProductQualityModule.componentSetter(element);
    }

    auditManagementModule = new LazyLoadedChildHelper<AuditManagementModuleComponent>();
    @ViewChild(AuditManagementModuleComponent) set auditManagementModuleComponentInit(element: AuditManagementModuleComponent) {
        this.auditManagementModule.componentSetter(element);
    }

    changeManagementModule = new LazyLoadedChildHelper<ChangeManagementModuleComponent>();
    @ViewChild(ChangeManagementModuleComponent) set changeManagementModuleComponentInit(element: ChangeManagementModuleComponent) {
        this.changeManagementModule.componentSetter(element);
    }

    complaintHandlingModule = new LazyLoadedChildHelper<ComplaintHandlingModuleComponent>();
    @ViewChild(ComplaintHandlingModuleComponent) set complaintHandlingModuleComponentInit(element: ComplaintHandlingModuleComponent) {
        this.complaintHandlingModule.componentSetter(element);
    }

    correctiveActionModule = new LazyLoadedChildHelper<CorrectiveActionModuleComponent>();
    @ViewChild(CorrectiveActionModuleComponent) set correctiveActionModuleComponentInit(element: CorrectiveActionModuleComponent) {
        this.correctiveActionModule.componentSetter(element);
    }

    documentManagementModule = new LazyLoadedChildHelper<DocumentManagementModuleComponent>();
    @ViewChild(DocumentManagementModuleComponent) set documentManagementModuleComponentInit(element: DocumentManagementModuleComponent) {
        this.documentManagementModule.componentSetter(element);
    }

    failureModeEffectsModule = new LazyLoadedChildHelper<FailureModeEffectsModuleComponent>();
    @ViewChild(FailureModeEffectsModuleComponent) set failureModeEffectsModuleeComponentInit(element: FailureModeEffectsModuleComponent) {
        this.failureModeEffectsModule.componentSetter(element);
    }
    trainingManagementModule = new LazyLoadedChildHelper<TrainingManagementModuleComponent>();
    @ViewChild(TrainingManagementModuleComponent) set trainingManagementModuleInit(element: TrainingManagementModuleComponent) {
        this.trainingManagementModule.componentSetter(element);
    }

    temperatureControlledInventoryModule = new LazyLoadedChildHelper<TemperatureControlledInventoryModuleComponent>();
    @ViewChild(TemperatureControlledInventoryModuleComponent) set temperatureControlledInventoryModuleInit(element: TemperatureControlledInventoryModuleComponent) {
        this.temperatureControlledInventoryModule.componentSetter(element);
    }

    supplierRatingModule = new LazyLoadedChildHelper<SupplierRatingModuleComponent>();
    @ViewChild(SupplierRatingModuleComponent) set supplierRatingModuleInit(element: SupplierRatingModuleComponent) {
        this.supplierRatingModule.componentSetter(element);
    }

    statisticalProcessControlModule = new LazyLoadedChildHelper<StatisticalProcessControlModuleComponent>();
    @ViewChild(StatisticalProcessControlModuleComponent) set statisticalProcessControlModuleInit(element: StatisticalProcessControlModuleComponent) {
        this.statisticalProcessControlModule.componentSetter(element);
    }

    riskManagementModule = new LazyLoadedChildHelper<RiskManagementModuleComponent>();
    @ViewChild(RiskManagementModuleComponent) set riskManagementModuleInit(element: RiskManagementModuleComponent) {
        this.riskManagementModule.componentSetter(element);
    }

    gageAndToolModule = new LazyLoadedChildHelper<GageAndToolModuleComponent>();
    @ViewChild(GageAndToolModuleComponent) set gageAndToolModuleInit(element: GageAndToolModuleComponent) {
        this.gageAndToolModule.componentSetter(element);
    }

    inProcessInspectionModule = new LazyLoadedChildHelper<InProcessInspectionModuleComponent>();
    @ViewChild(InProcessInspectionModuleComponent) set inProcessInspectionModuleInit(element: InProcessInspectionModuleComponent) {
        this.inProcessInspectionModule.componentSetter(element);
    }

    masterDataModule = new LazyLoadedChildHelper<MasterDataModuleComponent>();
    @ViewChild(MasterDataModuleComponent) set masterDataModuleInit(element: MasterDataModuleComponent) {
        this.masterDataModule.componentSetter(element);
    }

    nonConformanceModule = new LazyLoadedChildHelper<NonConformanceModuleComponent>();
    @ViewChild(NonConformanceModuleComponent) set nonConformanceModuleInit(element: NonConformanceModuleComponent) {
        this.nonConformanceModule.componentSetter(element);
    }

    serialNumberModule = new LazyLoadedChildHelper<SerialNumberModuleComponent>();
    @ViewChild(SerialNumberModuleComponent) set serialNumberModuleInit(element: SerialNumberModuleComponent) {
        this.serialNumberModule.componentSetter(element);
    }

    receivingInspectionModule = new LazyLoadedChildHelper<ReceivingInspectionModuleComponent>();
    @ViewChild(ReceivingInspectionModuleComponent) set receivingInspectionModuleInit(element: ReceivingInspectionModuleComponent) {
        this.receivingInspectionModule.componentSetter(element);
    }

    shopFloorExecutionModule = new LazyLoadedChildHelper<ShopFloorExecutionModuleComponent>();
    @ViewChild(ShopFloorExecutionModuleComponent) set shopFloorExecutionModuleInit(element: ShopFloorExecutionModuleComponent) {
        this.shopFloorExecutionModule.componentSetter(element);
    }









    //@ViewChild(AccessControlModuleComponent) accessControlModule: AccessControlModuleComponent;

    constructor(private menuItemAccessDetailsService: MenuItemAccessDetailsService, public domain: MenuItemAccessDomain,
        public menuItemAccessSerive: MenuItemAccessService, public tipSharedService: TipSharedService) {
        super("menuItemAccessDetails", domain, tipSharedService);
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.vari = this.angularDataService.returnLanguage();
        if (!this.vari) {
            setTimeout(()=>{
                this.initLanguage();
            });
        }
        this.defaultAccessType = "N";
        this.viewonlyAccessType = "V";
        this.setAccessOptions();
        this.domain.accessTypeChanged = false;
        if (!this.domain.currentSelectedModule) {
            this.uiRouter.stateService.go('app.accesscontrol.menuitemaccessangular.securitygrouplist');
        }

        if ((this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") && (this.userData.consolidatedSecurityGroup.viewOnlySecurityGroup == "F")) {
            this.domain.viewOnlyUser = false;
        } else {
            this.domain.viewOnlyUser = true;
        }
        this.unChangedMenuItemAccessData = [];
        this.currentGridResults = [];
        this.menuItemAccessListGridCanEdit = true;
        this.menuItemAccessListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MENU_ITEM_ACCESS_GRID_CONTAINER;
        this.menuItemAccessListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MENU_ITEM_ACCESS_GENERIC_NAME;
        this.currentSelectedMenuItemAccessRecord = null;
        this.currentRecordIndex = 0;
        this.menuTypeDefinition = {
            'M': this.vari[0].MAIN_MENU,
            'S': this.vari[0].SUBMENU,
            'F': this.vari[0].FORM,
            'T': this.vari[0].TABSHEET
        };

        this.domain.isCreatingNewSecurityGroup = false;

        this.subscribeToEventQueueService(this.domain, "MODULE_TYPE_CHANGED", () => {
            this.initializeGrid();
        });

        this.subscribeToEventQueueService(this.domain, "SECURITY_GROUP_RECORD_CHANGED", () => {
            this.setAccessOptions();
            this.initializeGrid();
        });

        this.subscribeToEventQueueService(this.domain, "DOWNLOAD_REPORT_CLICKED", () => {
            this.downloadReportClicked();
        });

    }

    ngAfterViewInit(): void {
        this.menuItemAccessGridHelper = new GridHelper(this.angularDataService, this.menuItemAccessListGridContainer, this.menuItemAccessListGenericName, this.dataGrid.getGridInstance());
        this.menuItemAccessGridDataSource = new TipGridDataSource(
            this.getOriginalGridData.bind(this),
            this.getCurrentGridResults.bind(this),
            this.getSelectedListRow.bind(this),
            this.getCurrentRecordIndex.bind(this),
            this.setCurrentGridResults.bind(this),
            this.setSelectedListRow.bind(this),
            this.setCurrentRecordIndex.bind(this)
        );

        this.loadMenuItemAccessList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccessOptions() {
        if (this.domain &&
            this.domain.currentSelectedSecurityGroupRecord &&
            this.domain.currentSelectedSecurityGroupRecord.viewOnlySecurityGroup == "T") {
            this.accessTypeOptions = [ {
                "id":   'V',
                "name": this.vari[0].VIEW_ONLY_ACCESS
            }, {
                "id":   'N',
                "name": this.vari[0].NO_ACCESS
            } ];
            this.accessTypes = [
                { "dbValue": "V", "dispValue": "View Only Access" },
                { "dbValue": "N", "dispValue": "No Access" }
            ];
            this.viewonlysecgrp = true;
        } else {
            this.accessTypeOptions = [ {
                "id":   'E',
                "name": this.vari[0].EDIT_ACCESS
            }, {
                "id":   'V',
                "name": this.vari[0].VIEW_ONLY_ACCESS
            }, {
                "id":   'N',
                "name": this.vari[0].NO_ACCESS
            } ];
            this.accessTypes = [
                { "dbValue": "E", "dispValue": "Edit Access" },
                { "dbValue": "V", "dispValue": "View Only Access" },
                { "dbValue": "N", "dispValue": "No Access" }
            ];
            this.viewonlysecgrp = false;
        }
    }

    initializeGrid() {
        this.currentSelectedMenuItemAccessRecord = null;
        this.currentRecordIndex = 0;
        this.domain.accessTypeChanged = false;
        this.loadMenuItemAccessList();
    }

    confirmCancelChanges() {
        let confirmMessage = this.vari[0].CANCEL_CURRENT_CHANGES;
        this.tipSharedService.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.cancelAccessTypeChanges();
                }
            });
    }

    setDefaultAccessType() {
        this.menuItemAccessGridData = this.menuItemAccessGridData.map(menuItem => {
            if (menuItem.menuType == 'S' || menuItem.menuType == 'M') {
                return menuItem;
            }
            menuItem.accessType = this.defaultAccessType;
            return menuItem;
        });
        this.domain.accessTypeChanged = true;
        this.menuItemAccessGridDataSource.refreshMapSource();
    }

    setRecord(record: ExtendedAcMenuItemDTO) {
        this.currentSelectedMenuItemAccessRecord = record;
        this.changeSelectedRow();
    }

    prevRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1 && this.currentRecordIndex < this.currentGridResults.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1) {
            this.currentRecordIndex = this.currentGridResults.length - 1;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    generateAcModuleAccessListForSave() {
        let acModuleAccessList: ExtendedAcMenuItemDTO[] = [];
        let unChangedMenuItemById: {[key: number]: ExtendedAcMenuItemDTO} = {};

        for (let menuItem of this.unChangedMenuItemAccessData) {
            unChangedMenuItemById[menuItem.menuId] = menuItem;
        }

        for (let menuItem of this.menuItemAccessGridData) {
            if (menuItem.menuType == 'M' || menuItem.menuType == 'S') continue;
            if (menuItem.accessType == unChangedMenuItemById[menuItem.menuId].accessType) continue;

            let acModuleAccess: ExtendedAcMenuItemDTO = {};
            if (menuItem.acModuleAccessPk != -1) {
                acModuleAccess.acModuleAccessPk = menuItem.acModuleAccessPk;
            }
            acModuleAccess.securityGroup = menuItem.securityGroup;
            acModuleAccess.moduleType = menuItem.moduleType;
            acModuleAccess.accessType = menuItem.accessType;
            acModuleAccess.acGtsn = (menuItem.acGtsn) ? menuItem.acGtsn :
                ((this.domain.gtTool && this.domain.gtTool.menuGtAccessRecord && this.domain.gtTool.menuGtAccessRecord.acGtsn)
                ? this.domain.gtTool.menuGtAccessRecord.acGtsn : 0);
            acModuleAccess.menuId = menuItem.menuId;
            acModuleAccess.businessUnit = menuItem.businessUnit;
            if (!acModuleAccess.securityGroup) acModuleAccess.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
            if (!acModuleAccess.businessUnit) acModuleAccess.businessUnit = this.userData.businessUnit;
            acModuleAccessList.push(acModuleAccess);
        }
        return acModuleAccessList;
    }

    updateModuleAccessKey(moduleAccessChanges) {
        let moduleAccessById = {};
        for (let moduleAccess of moduleAccessChanges) {
            moduleAccessById[moduleAccess.menuId] = moduleAccess;
        }
        for (let menuItem of this.menuItemAccessGridData) {
            if (moduleAccessById.hasOwnProperty(menuItem.menuId)) {
                menuItem.acModuleAccessPk = moduleAccessById[menuItem.menuId].acModuleAccessPk;
            }
        }
    }

    saveMenuItemAccessList() {
        const params = {
            "businessUnit":       this.userData.businessUnit,
            "securityGroup":      this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":         this.domain.currentSelectedModule,
            "acModuleAccessList": this.generateAcModuleAccessListForSave()
        };
        this.menuItemAccessDetailsService.saveMenuItemAccessList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.moduleAccessChanges) {
                    this.updateModuleAccessKey(data.moduleAccessChanges);
                    this.unChangedMenuItemAccessData = lodash.cloneDeep(this.menuItemAccessGridData);
                    this.domain.accessTypeChanged = false;
                    this.menuItemAccessGridDataSource.refreshMapSource();
                }
            }
        });
    }

    cancelAccessTypeChanges() {
        this.menuItemAccessGridData = lodash.cloneDeep(this.unChangedMenuItemAccessData);
        this.currentGridResults = this.unChangedMenuItemAccessData;
        this.domain.accessTypeChanged = false;
        this.menuItemAccessGridDataSource.refreshMapSource();
    }

    loadMenuItemAccessList() {
        if (this.domain.currentSelectedModule == 'GT' && !this.domain.gtTool.menuGtAccessRecord) {
            this.warningNoStockroom = this.vari[0].WARNING_STOCKROOM_TOOLTYPE_RELATION;
            this.tipSharedService.messageDialogBoxService.show(this.warningNoStockroom, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.menuItemAccessListGridConfig = this.listGetGridConfig();
            this.unChangedMenuItemAccessData = [];
            this.currentGridResults = [];
            this.menuItemAccessGridData = [];
            this.domain.viewOnlyUser = this.domain.currentSelectedSecurityGroupRecord.viewOnlySecurityGroup == "T";
            return;
        }
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":    this.domain.currentSelectedModule,
            "acGtsn":        this.domain.gtTool.menuGtAccessRecord.acGtsn ?
                this.domain.gtTool.menuGtAccessRecord.acGtsn : -1
        };
        this.menuItemAccessDetailsService.getMenuItemAccessList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.menuItemAccessList) {
                    //TODO Archive maintenance and  Purge maintenance
                    //39580 Removed Archive maintenance and Purge maintenance and Archive/Purge submenu from list
                    let tempMenuItemAccessList = [ 860, 861, 939 ];
                    let filterMenuItemAccessList = data.menuItemAccessList.filter(element => !tempMenuItemAccessList.includes(element.menuId));
                    if (!this.userData.licenseInfo.fleetManagement) {
                        let filteredOut = [ 'frmSnLogEvents', 'frmSnEvents', 'frmMTBFReporting' ];
                        filterMenuItemAccessList = filterMenuItemAccessList.filter(element => !filteredOut.includes(element.menuItem));
                    }
                    this.menuItemAccessGridData = this.buildHierarchyList(filterMenuItemAccessList as ExtendedAcMenuItemDTO[]);
                    this.currentGridResults = this.menuItemAccessGridData;
                    this.unChangedMenuItemAccessData = lodash.cloneDeep(this.menuItemAccessGridData);
                } else {
                    this.menuItemAccessGridData = [];
                    this.unChangedMenuItemAccessData = [];
                    this.currentGridResults = [];
                }
                this.menuItemAccessGridDataSource.refreshMapSource();
            }
        });
        this.menuItemAccessListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.menuItemAccessListGridContainer);
        gridConfig.columns = this.menuItemAccessDetailsService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = false;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = false;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnlyUser,
        };
        gridConfig.columnChooser = {
            "enabled": false,
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };

        gridConfig.scrolling = {
            "mode": 'standard'
        };

        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.menuItemAccessGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.menuItemAccessGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.menuItemAccessGridDataSource.storeState(e.component, this.setGridSetting.bind(this))
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedMenuItemAccessRecord = e.data;
                this.currentRecordIndex = this.currentGridResults.indexOf(e.data);
                this.changeSelectedRow();
                console.log(this);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach( (column) => {
                column.allowEditing = false;
                if (column.dataField === 'menuItemDesc') {
                    column.cssClass = "keepSpaces";
                } else if (column.dataField === 'accessType') {
                    column.allowEditing = true;
                    column.lookup = {
                        "dataSource": this.accessTypes,
                        "valueExpr":   'dbValue',
                        "displayExpr": 'dispValue'
                    };
                }
            });
        };

        gridConfig.onEditingStart = (row) => {
            this.currentSelectedMenuItemAccessRecord = row.data;
            this.currentRecordIndex = this.currentGridResults.indexOf(row.data);
            this.changeSelectedRow();
            if (row.data.menuType == "M" || row.data.menuType == "S") {
                row.cancel = true;
            }
        };

        gridConfig.onRowUpdated = () => {
            this.domain.accessTypeChanged = true;
        };

        gridConfig.onEditorPreparing = (evt) => {
            if(evt.parentType==="dataRow" && evt.dataField === "accessType"){
              evt.editorOptions.onFocusOut = () => {
                evt.component.saveEditData();
              }
            }
          }

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.currentSelectedMenuItemAccessRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.currentRecordIndex, this.currentSelectedMenuItemAccessRecord);
    }

    processMenuItemDescription(menuItem) {
        menuItem.menuTypeDefinition = this.menuTypeDefinition[menuItem.menuType];
        menuItem.menuItemDesc = this.getVariMessage(menuItem.menuItemDesc);
        let tabSpace = '\t'; // tab space
        menuItem.menuItemDesc = tabSpace.repeat(menuItem.level) + menuItem.menuItemDesc;
    }

    traversingTree(node: ExtendedAcMenuItemDTO, childList: {[key: number]: number[]}, hierarchyList: ExtendedAcMenuItemDTO[], menuItemByMenuId: {[key: number]: ExtendedAcMenuItemDTO}, visited: {[key: number]: boolean}) {
        if (visited[node.menuId]) {
            return;
        }
        visited[node.menuId] = true;
        hierarchyList.push(node);
        this.processMenuItemDescription(node);

        for (let childId of childList[node.menuId]) {
            let child = menuItemByMenuId[childId];
            child.level = node.level + 1;
            this.traversingTree(child, childList, hierarchyList, menuItemByMenuId, visited);
        }
    }

    topologicalSort(nodeId: number, childList: {[key: number]: number[]}, visited: {[key: number]: number}, list: number[]) {
        visited[nodeId] = 1;
        for (let childId of childList[nodeId]) {
            if (!visited.hasOwnProperty(childId)) {
                this.topologicalSort(childId, childList, visited, list);
            }
        }
        list.push(nodeId);
    }

    buildHierarchyList(menuItems: ExtendedAcMenuItemDTO[]) {
        let menuItemByMenuId: {[key: number]: ExtendedAcMenuItemDTO} = {};
        let childList: {[key: number]: number[]} = {};

        for (let menuItem of menuItems) {
            menuItem.level = 0;
            menuItemByMenuId[menuItem.menuId] = menuItem;
            childList[menuItem.menuId] = [];
        }

        for (let menuItem of menuItems) {
            const parentId = menuItem.parentMenuId;
            if (childList.hasOwnProperty(parentId)) {
                childList[parentId].push(menuItem.menuId);
            }
        }

        let topoSortList: number[] = [];
        let visited: {[key: number]: number} = {};
        for (let menuId in menuItemByMenuId) {
            if (!visited.hasOwnProperty(parseInt(menuId))) {
                this.topologicalSort(parseInt(menuId), childList, visited, topoSortList);
            }
        }
        topoSortList.reverse();

        topoSortList = topoSortList.sort((itemA, itemB) => {
            return menuItemByMenuId[itemA].moduleSeq - menuItemByMenuId[itemB].moduleSeq;
        });

        for (let menuItem of menuItems) {
            if (childList[menuItem.menuId]) {
                childList[menuItem.menuId] = childList[menuItem.menuId].sort((itemA, itemB) => {
                    return menuItemByMenuId[itemA].moduleSeq - menuItemByMenuId[itemB].moduleSeq;
                });
            }
        }

        let hierarchyList: ExtendedAcMenuItemDTO[] = [];
        let traversed: {[key: number]: boolean} = [];
        for (let menuId of topoSortList) {
            let menuItem = menuItemByMenuId[menuId];
            if (menuItem.level === 0) {
                this.traversingTree(menuItem, childList, hierarchyList, menuItemByMenuId, traversed);
            }
        }

        return hierarchyList;
    }

    loadAcessControlModule (){
        this.accessControlModule.loadComponent().then(element => {
            element.openAccessControlModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'AC');
        });
    }

    loadAdvProductQualityModule(){
        this.advProductQualityModule.loadComponent().then(element => {
            element.openAdvProductQualityModule(this);
        });
    }

    loadAuditManagementModule(){
        this.auditManagementModule.loadComponent().then(element => {
            element.openAuditManagementModule(this);
        });
    }

    loadChangeManagementModule(){
        this.changeManagementModule.loadComponent().then(element => {
            element.openChangeManagementModule(this);
        });
    }

    // openComplaintHandlingModule(this);
    loadComplaintHandlingModule(){
        this.complaintHandlingModule.loadComponent().then(element => {
            element.openComplaintHandlingModule(this);
        });
    }

    loadCorrectiveActionModule(){
        this.correctiveActionModule.loadComponent().then(element => {
            element.openCorrectiveActionModule(this);
        });
    }

    loadDocumentManagementModule(){
        this.documentManagementModule.loadComponent().then(element => {
            element.openDocumentManagementModule(this);
        });
    }

    loadFailureModeEffectsModule(){
        this.failureModeEffectsModule.loadComponent().then(element => {
            element.openFailureModeEffectsModule(this);
        });
    }
    loadTrainingManagementModule(){
        this.trainingManagementModule.loadComponent().then(element => {
            element.openTrainingManagementModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'TM');
        });
    }

    loadTemperatureControlledInventoryModule(){
        this.temperatureControlledInventoryModule.loadComponent().then(element => {
            element.openTemperatureControlledInventoryModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'TCM');
        });
    }

    loadSupplierRatingModule(){
        this.supplierRatingModule.loadComponent().then(element => {
            element.openSupplierRatingModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'SR');
        });
    }

    loadStatisticalProcessControlModule(){
        this.statisticalProcessControlModule.loadComponent().then(element => {
            element.openStatisticalProcessControlModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'SPC');
        });
    }

    loadRiskManagementModule(){
        this.riskManagementModule.loadComponent().then(element => {
            element.openRiskManagementModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'RSK');
        });
    }

    loadGageAndToolModule(){
        this.gageAndToolModule.loadComponent().then(element => {
            element.openGageAndToolModule(this);
        });
    }

    loadInProcessInspectionModule(){
        this.inProcessInspectionModule.loadComponent().then(element => {
            element.openInProcessInspectionModule(this);
        });
    }

    loadMasterDataModule(){
        this.masterDataModule.loadComponent().then(element => {
            element.openMasterDataModule(this);
        });
    }

    loadNonConformanceModule(){
        this.nonConformanceModule.loadComponent().then(element => {
            element.openNonConformanceModule(this);
        });
    } 

    loadSerialNumberModule(){
        this.serialNumberModule.loadComponent().then(element => {
            element.openSerialNumberModule(this);
        });
    }

    loadReceivingInspectionModule(){
        this.receivingInspectionModule.loadComponent().then(element => {
            element.openReceivingInspectionModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'RI');        });
    }

    loadShopFloorExecutionModul(){
        this.shopFloorExecutionModule.loadComponent().then( element => {
            element.openShopFloorExecutionModule(this.domain.currentSelectedSecurityGroupRecord.securityGroup, 'SFE');
        });
    }

    
    



    // TODO: Integrate when module setups are migrated
    openModuleSetup() {
          switch (this.domain.currentSelectedModule) {
             case "AC":
                this.loadAcessControlModule();
                 break;
             case "NC":
                this.loadNonConformanceModule();
                break;
            case "RI":
                this.loadReceivingInspectionModule();
                break;
            case "CA":
                this.loadCorrectiveActionModule();
                break;
            case "CH":
                this.loadComplaintHandlingModule();
                break;
            case "AM":
                this.loadAuditManagementModule();
                break;
            case "DM":
                this.loadDocumentManagementModule();
                break;    
            case "IP":
                this.loadInProcessInspectionModule();
                break;
            case "SN":
                this.loadSerialNumberModule();
                break;
        
            case "GT":
                this.loadGageAndToolModule();
                break;
            case "SFE":
                this.loadShopFloorExecutionModul();
                break;
            case "MD":
                this.loadMasterDataModule();
                break;
            case "APQ":
                this.loadAdvProductQualityModule();
                break;
            case "RSK":
                this.loadRiskManagementModule();
                break;
            case "FME":
                this.loadFailureModeEffectsModule();
                break;
            case "CM":
                this.loadChangeManagementModule();
                break;
            case "SPC":
                this.loadStatisticalProcessControlModule();
                break;
            case "SR":
                this.loadSupplierRatingModule();
                break;
            case "TCM":
                this.loadTemperatureControlledInventoryModule();
                break;
	        case "TM":
                this.loadTrainingManagementModule();
                break;
            default:
                 break;
        }
    }

    downloadReportClicked() {
        this.showSqlQueryOnReport = false;
        showModal(this.MenuItemAccessReportModal.nativeElement);
    }

    downloadMenuItemAccessReport () {
        let menuItemAccessListForReport = lodash.cloneDeep(this.menuItemAccessGridData);
        menuItemAccessListForReport.forEach(row => {
            row.menuType = this.menuTypeDefinition[row.menuType];
        });
        let params = {
            "menuItemAccessList": menuItemAccessListForReport,
            "showSqlQuery":       this.showSqlQueryOnReport,
            "businessUnit":       this.userData.businessUnit,
            "securityGroup":      this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":         this.domain.currentSelectedModule,
            "acGtsn":             this.domain.gtTool.menuGtAccessRecord.acGtsn ?
                this.domain.gtTool.menuGtAccessRecord.acGtsn : -1
        };
        this.tipDownloadFileComponent
            .downloadFileFromServer({method: "PUT", name: 'ac/getMenuItemAccessReport', fields: params});
        hideModal(this.MenuItemAccessReportModal.nativeElement);
        // this.menutItemAccessDetailsService.downloadMenuItemAccessReport(params).then(result => {
        //     let contentDispositionHeader = result.headers('Content-Disposition');
        //     let fileName =  this.extractReportFileNameFromHeader(contentDispositionHeader);
        //     let file = new Blob([ result.data ], { "type": 'octet/stream' });
        //     let dllink = document.createElement('a');
        //     dllink.href = window.URL.createObjectURL(file);
        //     dllink.setAttribute("download", fileName);
        //     document.body.appendChild(dllink);
        //     dllink.click();
        //     document.body.removeChild(dllink);
        //     angular.element('#MenuItemAccessReportModal').modal('hide');
        // });
    }

    getOriginalGridData() {
        return this.menuItemAccessGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getSelectedListRow() {
        return this.currentSelectedMenuItemAccessRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: ExtendedAcMenuItemDTO[]) {
        this.menuItemAccessGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ExtendedAcMenuItemDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setSelectedListRow(currentSelectedRecord: ExtendedAcMenuItemDTO) {
        this.originalMenuItemAccessRecord = lodash.cloneDeep(currentSelectedRecord);
        this.currentSelectedMenuItemAccessRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting: any) {
        this.gridSettings = gridSetting;
    }


}

