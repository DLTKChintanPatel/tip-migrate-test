import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from "src/sm_client/app/components/common/enums-angular";
import { SrValidStatus } from "src/sm_client/app/common/dataservice/domain/srValidStatus.model";
import { SupplierStatusUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusUpdateRequestDTO.model";
import { SupplierStatusDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import dxDataGrid, { EditorPreparingEvent, InitNewRowEvent, RowInsertedEvent, RowInsertingEvent, RowRemovedEvent } from 'devextreme/ui/data_grid';
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";

@Component({
    selector: 'sm-status-update',
    templateUrl: './smStatusUpdate.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipInfoDrilldownComponent
    ]
})
export class SmStatusUpdateComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smSupStatusGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smSupStatusGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smSupStatusGridConfig = signal<TipGridConfig<any>>(null);
    smSupStatusGridHelper: GridHelper;
    smSupplierStatusGridData = signal<SupplierStatusDTO[]>([]);
    suppliermasterSelectedRow: any;
    statusCodes: SrValidStatus[];
    userCanEdit: boolean;
    isSmStatusUpdateViewOnly = signal<boolean>(false);
    gridCanEdit = signal<boolean>(false);
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownViewChild = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    statusToBeSaved: SupplierStatusDTO;
    originalGridData: SupplierStatusDTO[];
    smSupStatusGrid = viewChild.required<GridComponent>('smSupStatusGrid');

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierMasterService: SupplierMasterService, public smStatusUpdateService: SmStatusUpdateService, router: Router) {
        super('smStatusUpdate', domain, tipSharedService, notificationService, supplierMasterService, router);

        // Effect for LazyLoadedChildHelper initialization
        effect(() => {
            const element = this.infoDrillDownViewChild();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.smSupStatusGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_STATUS_UPDATE_GRID_CONTAINER;
        this.smSupStatusGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_STATUS_UPDATE_GENERIC_NAME;
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.statusCodes = [];
        this.smSupplierStatusGridData.set([]);
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.handleStaeParams();

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmStatusUpdateViewOnly.set(!this.userCanEdit);
                if (this.isSmStatusUpdateViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit.set(true);
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.navigationService.getCurrentState());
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
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smSupStatusGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.smSupStatusGridContainer, this.smSupStatusGridGenericName, this.smSupStatusGrid().getGridInstance());
        this.loadData().then(() => {
            this.smSupStatusGridConfig.set(this.getListGridConfig());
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
        this.isSmStatusUpdateViewOnly.set(true);
        this.gridCanEdit.set(false);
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
            if (data.message) {
                this.showWarningMessage(data.message).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smSupplierStatusGridData.set(data.supplierStatusList);
                this.originalGridData = lodash.cloneDeep(this.smSupplierStatusGridData());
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
        return this.gridCanEdit();
    }

    getListGridConfig(): TipGridConfig<SupplierStatusDTO> {
        let gridConfig: TipGridConfig<SupplierStatusDTO> = GridComponent.getGridDefaultConfig(this.smSupStatusGridContainer, true);
        gridConfig.columns = this.smStatusUpdateService.getSupplierStatusGridColumns(this.lang(), this.statusCodes);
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
                e.editorOptions.disabled = e.row.data.cdatetime ? true : false;
            }

            // Set up special handling for supplierStatus field
            if (e.dataField == "supplierStatus") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    this.onStatusCodeChange(args.value, e);
                };
            }
            if(e.dataField == "creason") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.creason = args.value;
                };
            }
        };
        gridConfig.stateStoring = this.smSupStatusGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smSupStatusGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateNewStatus(rowData: SupplierStatusDTO): boolean {
        this.warningMessage = '';
        if (!rowData.supplierStatus) {
            this.warningMessage = this.lang().SUPPLIER_STATUS_BLANK_WARN;
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (!rowData.creason) {
            this.warningMessage = this.lang().REASON_STATUS_CHANGED_BLANK_WARN;
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    onStatusCodeChange(val: string, e: EditorPreparingEvent<SupplierStatusDTO, SupplierStatusDTO>): void {
        let dataGrid: dxDataGrid = this.smSupStatusGrid().getGridInstance();
        const focusedRowKey = dataGrid.option("focusedRowKey");
        const rowIndex = dataGrid.getRowIndexByKey(focusedRowKey);

        for (let statusCode of this.statusCodes) {
            if (statusCode.supplierStatus == val) {
                e.row.data.supplierStatus = statusCode.supplierStatus;
                e.row.data.newStatus = statusCode.statusCode;
                e.row.data.statusDescription = statusCode.statusDesc;
                break;
            }
        }
    }

    clickAdd(): void {
        $log.info('clickAdd');
        let newSupplierStatus = {
            "loginId":                     this.userData.loginId,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          "",
            "supplierNumber":              "",
            "siteCode":                    !this.userData.businessUnitObj.activateSupplierBySiteCode ? this.userData.businessUnitObj.defaultSiteCode : this.domain.getCurrentSiteCode(),
            "manageSupplierBySiteCode":    "",
            "defaultBusinessUnitSiteCode": "",
            "supplierStatus":              ""
        };
        this.smSupplierStatusGridData.update(data => [...data, newSupplierStatus]);
        this.statusToBeSaved = newSupplierStatus;
        let index = this.smSupplierStatusGridData().length - 1;
        let dataGrid = this.smSupStatusGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        this.domain.dataEdited = true;
    }

    saveSupplierStatus(rowData?: SupplierStatusDTO): void {
        $log.info("rowData: " + rowData);
        if(this.validateNewStatus(rowData)) {

            this.smSupStatusGrid().getGridInstance().saveEditData().then(() => {
                if (rowData) {
                    if(this.userData.businessUnitObj.activateSupplierBySiteCode === 'F') {
                        rowData.siteCode = this.userData.businessUnitObj.defaultSiteCode;
                    } else {
                    rowData.siteCode = this.domain.getCurrentSiteCode();
                    }
                    let request: SupplierStatusUpdateRequestDTO = {
                        "loginId":                     this.userData.loginId,
                        "businessUnit":                this.userData.businessUnit,
                        "masterBusinessUnit":          this.userData.masterBusinessUnit,
                        "supplierNumber":              this.suppliermasterSelectedRow.supplier,
                        "siteCode":                    this.domain.getCurrentSiteCode(),
                        "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                        "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode,
                        "supplierStatus":              rowData
                    };
                    return this.smStatusUpdateService.saveSupplierStatus(request, true).subscribe(data => {
                        $log.info('Received: ', data);
                        if (data.message) {
                            this.showWarningMessage(data.message);
                            if (data.messageType == 'INFO') {
                                this.smSupplierStatusGridData.set(data.supplierStatusList);
                                this.domain.dataEdited = false;
                            }
                        } else {
                            let index: number = this.smSupplierStatusGridData().indexOf(rowData);
                            this.smSupplierStatusGridData.update(gridData => {
                                const newData = [...gridData];
                                newData[index] = data.supplierStatusList[0];
                                return newData;
                            });
                            this.domain.dataEdited = false;
                            if (this.domain.currentSupplier) {
                                this.domain.currentSupplier.supplierStatus = rowData.supplierStatus;
                                if (rowData.newStatus) {
                                    this.domain.currentSupplier.mrp_Status = rowData.newStatus;
                                }
                            }
                            this.originalGridData = lodash.cloneDeep(this.smSupplierStatusGridData());
                        }
                    });
                }
            });
        }
    }

    drilldownRevisedBy(drilldownValue: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }

    handleStaeParams(): void {
        let promise: Promise<void>;
        const stateParams = this.navigationService.getCurrentParams();
        if (stateParams?.amsn) {
            // get main record
            let supCond: any = { "columnValue": 2, "operationValue": "1", "criteriaValue": [ stateParams.supplier ] };
            let siteCond: any = { "columnValue": 18, "operationValue": "31", "criteriaValue": [ stateParams.siteCode ] };
            let crit: any = null;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                crit = { "relation": "AND", "conditions": [ supCond, siteCond ] };
            } else {
                crit = { "relation": "AND", "conditions": [ supCond ] };
            }
            let params: QueryRequestDTO = {};
            params.queryType = "SM";
            params.conditions = JSON.stringify(crit);
            this.userCanEdit = this.userCanEdit && !stateParams.readOnly;
            this.domain.fromSn = stateParams.amsn;
            this.domain.doneReturn = stateParams.returnDest;

            if (this.domain.doneReturn == "/app/auditprocess/auditresult") {
                // readOnly is a top-level key on the navigation params (set by AuditResult.gotoSupplierStatus()),
                // not nested at data.params.readOnly. Persisting it in the singleton domain ensures it survives
                // intra-supplier-master tab navigation — on returning to this tab there is no amsn in the route
                // params, so without this the read-only flag would be lost and the grid's + button would re-enable.
                this.domain.setSupplierReadOnly(!!stateParams.readOnly);
            }

            promise = firstValueFrom(this.supplierMasterService.getSupplierListData(params)).then(data => {
                $log.info("from stateParams result: ", data);
                if (data.message) {
                    this.showWarningMessage(data.message).then(() => {
                        this.goDone();
                    });
                } else {
                    if (data.supplierListResponseDTO && data.supplierListResponseDTO.length > 0) {
                        this.domain.setCurrentSupplier(data.supplierListResponseDTO[0]);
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
            this.isSmStatusUpdateViewOnly.set(this.domain.getSupplierReadOnly() || !this.userCanEdit);
            this.gridCanEdit.set(!this.isSmStatusUpdateViewOnly());
            this.loadStatusCodeList();

            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.suppliermasterSelectedRow) {
                this.loadSupplierStatus();
            }
            this.applyMenuItemAccess();
        });
    }

    clickCancel(): void {
        this.smSupStatusGrid().getGridInstance().cancelEditData();
        this.smSupplierStatusGridData.set(lodash.cloneDeep(this.originalGridData));
        this.smSupStatusGrid().getGridInstance().repaint();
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
                                this.navigate([transitionInfo.goingToState]);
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
    addButtonDisable() {
        return (this.isSmStatusUpdateViewOnly() || this.domain.dataEdited);
    }

}
