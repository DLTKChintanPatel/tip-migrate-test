import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmStatusUpdateService } from "./smStatusUpdate.svc";
import $log from 'hlog';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from "../../common/enums-angular";
import { SrValidStatus } from "src/sm_client/app/common/dataservice/domain/srValidStatus.model";
import { SupplierStatusUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusUpdateRequestDTO.model";
import { SupplierStatusDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import dxDataGrid, { EditorPreparingEvent, InitNewRowEvent, RowInsertedEvent, RowInsertingEvent, RowRemovedEvent } from 'devextreme/ui/data_grid';
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";

@Component({
    templateUrl: './smStatusUpdate.html',
    selector: 'sm-status-update'
})
export class SmStatusUpdateComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smSupStatusGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smSupStatusGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smSupStatusGridConfig: TipGridConfig<any>;
    smSupStatusGridHelper: GridHelper;
    smSupplierStatusGridData: SupplierStatusDTO[];
    suppliermasterSelectedRow: any;
    statusCodes: SrValidStatus[];
    userCanEdit: boolean;
    isSmStatusUpdateViewOnly: boolean;
    gridCanEdit: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    statusToBeSaved: SupplierStatusDTO;
    originalGridData: SupplierStatusDTO[];
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild('smSupStatusGrid') smSupStatusGrid: GridComponent;

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierMasterService: SupplierMasterService, public smStatusUpdateService: SmStatusUpdateService) {
		super('smStatusUpdate', domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.smSupStatusGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_STATUS_UPDATE_GRID_CONTAINER;
        this.smSupStatusGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_STATUS_UPDATE_GENERIC_NAME;
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.statusCodes = [];
        this.smSupplierStatusGridData = [];
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.handleStaeParams();

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmStatusUpdateViewOnly = !this.userCanEdit;
                if (this.isSmStatusUpdateViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.uiRouter.globals.current.name, {}, { "reload": this.uiRouter.globals.current.name });
                }
            }
            if (this.suppliermasterSelectedRow) {
                this.loadSupplierStatus();
            }
            this.applyMenuItemAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            if(this.statusToBeSaved){
                this.saveSupplierStatus(this.statusToBeSaved); 
            } 
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            $log.info("cancel");
            this.clickCancel(); 
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smSupStatusGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.smSupStatusGridContainer, this.smSupStatusGridGenericName, this.smSupStatusGrid.getGridInstance());
        this.loadData().then(() => {
            this.smSupStatusGridConfig = this.getListGridConfig();
        });
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ||
            this.userData.menuAccessMap.SRtsStatusUpdates7.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmStatusUpdateViewOnly = true;
        this.gridCanEdit = false;
    }

    async loadData(): Promise<void> {
        //this.loadSupplierStatus();
        await this.loadStatusCodeList();
    }

    loadSupplierStatus() {
        let request: BaseSupplierRequestDTO = {
            "loginId":                     this.userData.loginId,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        this.supplierMasterService.getSupplierStatus(request).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.showWarningMessage(data.message).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smSupplierStatusGridData = data.supplierStatusList;
                this.originalGridData = lodash.cloneDeep(this.smSupplierStatusGridData);
            }
        });
    }

    async loadStatusCodeList() {
        let params: CodeRequestDTO = {
            "loginId":           this.userData.loginId,
            "businessUnit":      this.userData.businessUnit,
            "statusCodeType":    STATUS_CODE_TYPE.SUPPLIER,
            "appliesToSupplier": 'T',
            "RStatus":           'A'
        };
        const data = await firstValueFrom(this.supplierMasterService.getSupplierStatusList(params));
        $log.info('Received: ', data);
        this.statusCodes = data.supplierStatusCodes;
        this.statusCodes.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<SupplierStatusDTO> {
        let gridConfig: TipGridConfig<SupplierStatusDTO> = GridComponent.getGridDefaultConfig(this.smSupStatusGridContainer, true);
        gridConfig.columns = this.smStatusUpdateService.getSupplierStatusGridColumns(this.vari[0], this.statusCodes);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this),
            "selectTextOnEditStart": true,
            "startEditAction": "click"
        };
        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<SupplierStatusDTO, SupplierStatusDTO>) => {
            $log.info('onEditorPreparing', e);
            // Only make non-supplier status and non-creason fields readonly
            if (e.parentType == "dataRow" && e.dataField !== "supplierStatus" && e.dataField !== "creason") {
                e.editorOptions.disabled = !e.row.isNewRow;
            }

            // Set up special handling for supplierStatus field
            if (e.dataField == "supplierStatus") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    this.onStatusCodeChange(args.value);
                };
            }

            // Mark data as edited when any field changes
            if (e.parentType === "dataRow") {
                const originalOnValueChanged = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = (args) => {
                    if (originalOnValueChanged) {
                        originalOnValueChanged(args);
                    }
                    $log.info('value changed', args);
                    this.domain.dataEdited = true;
                };
            }
        };

        gridConfig.onInitNewRow = (e: InitNewRowEvent<SupplierStatusDTO, SupplierStatusDTO>) => {
            $log.info('onInitNewRow', e);
            e.data.loginid = this.userData.loginId;
            e.data.businessUnit = this.userData.businessUnit;
            if(this.userData.businessUnitObj.activateSupplierBySiteCode === 'F') {
                e.data.siteCode = this.userData.businessUnitObj.defaultSiteCode;
            } else {
                e.data.siteCode = this.domain.getCurrentSiteCode();
            }
        };

        gridConfig.onRowInserting = (e: RowInsertingEvent<SupplierStatusDTO, SupplierStatusDTO>) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewStatus(e.data, defer);
            e.cancel = defer.promise();
        };

        gridConfig.onRowInserted = (e: RowInsertedEvent<SupplierStatusDTO, SupplierStatusDTO>) => {
            $log.info('onRowInserted', e);
            this.statusToBeSaved = e.data;
        };
        gridConfig.stateStoring = this.smSupStatusGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smSupStatusGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateNewStatus(rowData: SupplierStatusDTO, defer): void {
        this.warningMessage = '';
        if (!rowData.supplierStatus) {
            this.warningMessage = this.vari[0].SUPPLIER_STATUS_BLANK_WARN;
        }
        if (!rowData.creason) {
            this.warningMessage = this.vari[0].REASON_STATUS_CHANGED_BLANK_WARN;
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            defer.resolve();
        }
    }

    onStatusCodeChange(val: string): void {
        let dataGrid: dxDataGrid = this.smSupStatusGrid.getGridInstance();
        const focusedRowKey = dataGrid.option("focusedRowKey");
        const rowIndex = dataGrid.getRowIndexByKey(focusedRowKey);

        for (let statusCode of this.statusCodes) {
            if (statusCode.supplierStatus == val) {
                dataGrid.cellValue(rowIndex !== -1 ? rowIndex : 0, "supplierStatus", statusCode.supplierStatus);
                dataGrid.cellValue(rowIndex !== -1 ? rowIndex : 0, "newStatus", statusCode.statusCode);
                dataGrid.cellValue(rowIndex !== -1 ? rowIndex : 0, "statusDescription", statusCode.statusDesc);
                this.domain.dataEdited = true;
                break;
            }
        }
    }

    clickAdd(): void {
        $log.info('clickAdd');
        this.smSupStatusGrid.getGridInstance().addRow();
        this.domain.dataEdited = true;
    }

    saveSupplierStatus(rowData?: SupplierStatusDTO): void {
        $log.info("rowData: " + rowData);
        this.smSupStatusGrid.getGridInstance().saveEditData().then(() => {
            // Just use the provided rowData since we've refactored the editing approach
            const editedRow = rowData;

            if (editedRow) {
                if(this.userData.businessUnitObj.activateSupplierBySiteCode === 'F') {
                    editedRow.siteCode = this.userData.businessUnitObj.defaultSiteCode;
                } else {
                   editedRow.siteCode = this.domain.getCurrentSiteCode();
                }
                let request: SupplierStatusUpdateRequestDTO = {
                    "loginId":                     this.userData.loginId,
                    "businessUnit":                this.userData.businessUnit,
                    "masterBusinessUnit":          this.userData.masterBusinessUnit,
                    "supplierNumber":              this.suppliermasterSelectedRow.supplier,
                    "siteCode":                    this.domain.getCurrentSiteCode(),
                    "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                    "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode,
                    "supplierStatus":              editedRow
                };
                return this.smStatusUpdateService.saveSupplierStatus(request, true).subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        if (data.messageType == 'INFO') {
                            this.smSupplierStatusGridData = data.supplierStatusList;
                            this.domain.dataEdited = false;
                        }
                    } else {
                        let index: number = this.smSupplierStatusGridData.indexOf(editedRow);
                        this.smSupplierStatusGridData[index] = editedRow;
                        this.domain.dataEdited = false;
                        this.originalGridData = lodash.cloneDeep(this.smSupplierStatusGridData);
                    }
                });
            }
        });
    }

    drilldownRevisedBy(drilldownValue: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }

    handleStaeParams(): void {
        let promise: Promise<void>;
        if (this.uiRouter.globals.params?.data?.params?.amsn) {
            // get main record
            let supCond: any = { "columnValue": 2, "operationValue": "1", "criteriaValue": [ this.uiRouter.globals.params.data.params.supplier ] };
            let siteCond: any = { "columnValue": 18, "operationValue": "31", "criteriaValue": [ this.uiRouter.globals.params.data.params.siteCode ] };
            let crit: any = null;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                crit = { "relation": "AND", "conditions": [ supCond, siteCond ] };
            } else {
                crit = { "relation": "AND", "conditions": [ supCond ] };
            }
            let params: QueryRequestDTO = {};
            params.queryType = "SM";
            params.conditions = JSON.stringify(crit);
            this.userCanEdit = this.userCanEdit && !this.uiRouter.globals.params.data.params.readOnly;
            this.domain.fromSn = this.uiRouter.globals.params.data.params.amsn;
            this.domain.doneReturn = this.uiRouter.globals.params.data.params.returnDest;
            
            if (this.domain.doneReturn == "app.auditprocess.auditresult") {
                this.domain.setSupplierReadOnly(lodash.get(this.uiRouter, 'globals.params.data.params.readOnly'));
            }

            promise = firstValueFrom(this.supplierMasterService.getSupplierListData(params)).then(data => {
                $log.info("from stateParams result: ", data);
                if (data.message) {
                    this.showWarningMessage(data.message).then(() => {
                        this.goDone();
                    });
                } else {
                    if (data.supplierListResponseDTO && data.supplierListResponseDTO.length > 0) {
                        this.domain.setSupplierList(data.supplierListResponseDTO);
                        this.domain.setCurrentSupplier(this.domain.supplierList[0]);
                        this.domain.setSupplierSelected(true);
                    } else {
                        this.showWarningMessage("SUPPLIER_NOT_FOUND").then(() => {
                            this.goDone();
                        });
                    }
                }
            });
        } else {
            promise = Promise.resolve();
        }

        promise.then(() => {
            this.isSmStatusUpdateViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
            this.gridCanEdit = !this.isSmStatusUpdateViewOnly;
            this.loadStatusCodeList();

            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.suppliermasterSelectedRow) {
                this.loadSupplierStatus();
            }
            this.applyMenuItemAccess();
        });
    }

    clickCancel(): void {
        this.smSupStatusGrid.getGridInstance().cancelEditData();
        this.smSupplierStatusGridData = lodash.cloneDeep(this.originalGridData);
        this.smSupStatusGrid.getGridInstance().repaint();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.dataEdited) {
                    this.showMessageBox("WARN_ON_NAVIGATION", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                this.domain.dataEdited = false;
                                this.domain.isCreating = false;
                                this.uiRouter.stateService.go(transitionInfo.goingToState, {});
                            });
                        }
                    });
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}