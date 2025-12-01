import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ApprovalGroupDomain } from "../approvalGroup.domain";
import { ApprovalGroupCommonController } from "../approvalGroupCommon.controller";
import { ApprovalGroupSupplierAccessService } from "./approvalGroupSupplierAccess.service";
import { ApprovalGroupSuppRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import * as lodash from 'lodash';
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ApprGrSuppRelAddDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGrSuppRelAddDeleteRequestDTO.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ApprovalGroupService } from "../approvalGroup.service";
import { ApprovalGroupSuppRelDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelDTO.model";
import { ApprGrSuppRelRecordDTO } from "src/sm_client/app/common/dataservice/dto/apprGrSuppRelRecordDTO.model";

@Component({
    selector: 'approval-group-supplier-access',
	templateUrl: './approvalGroupSupplierAccess.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        SupplierFindFormComponent
    ]
})
export class ApprovalGroupSupplierAccessComponent extends ApprovalGroupCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    approvalGroupSupplierAccessGridContainer: string;
    approvalGroupSupplierAccessGenericName: string;
    supplierHistoryGridContainer: string;
    supplierHistoryGenericName: string;
    approvalGroupSupplierAccessGridData: ApprovalGroupSuppRelDTO[];
    supplierHistoryData: ApprovalGroupSuppRelDTO[];
    addOrDeleteSupplierAccessData: ApprGrSuppRelRecordDTO[];
    approvalGroupSupplierAccessGridConfig: TipGridConfig<ApprovalGroupSuppRelDTO>;
    activateBySiteCode: boolean;
    mapSource: DataSource;
    currentSelectedSupplierAccessRecord: ApprovalGroupSuppRelDTO;
    supplierHistoryGridConfig: TipGridConfig<ApprovalGroupSuppRelDTO>;
    supplierAccessGridHelper: GridHelper;
    supplierHistoryGridHelper: GridHelper;

    @ViewChild(GridComponent) supplierAccessGridComponent: GridComponent;
    @ViewChild(GridComponent) supplierHistoryGridComponent: GridComponent;

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>()
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);

    }

    constructor(public approvalGroupSupplierAccessService: ApprovalGroupSupplierAccessService,public domain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService, router: Router) {
        super("approvalgroupsupplieraccess", approvalGroupService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
       super.onInit();
       this.onConstructor();

       this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
        this.loadApprovalGroupSupplierAccess();
       })

       this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
        this.saveChanges();
       })

       this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
        this.cancelEditMode();
       })

    }
    ngAfterViewInit(): void {
        this.supplierAccessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.approvalGroupSupplierAccessGridContainer, this.approvalGroupSupplierAccessGenericName, this.supplierAccessGridComponent.getGridInstance());
        this.approvalGroupSupplierAccessGridConfig = this.listGetGridConfig();

        this.supplierHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.supplierHistoryGridContainer, this.supplierHistoryGenericName, this.supplierHistoryGridComponent.getGridInstance());

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        this.approvalGroupSupplierAccessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.approvalGroupSupplierAccessGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_SUPPLIER_ACCESS_GENERIC_NAME;
        this.supplierHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.supplierHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_SUPPLIER_HISTORY_GENERIC_NAME;
        this.approvalGroupSupplierAccessGridData = [];
        this.supplierHistoryData = [];
        this.addOrDeleteSupplierAccessData = [];
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
        this.loadApprovalGroupSupplierAccess();

        this.mapSource = new DataSource({
            "store":    this.approvalGroupSupplierAccessGridData.slice(),
            "paginate": false
        });
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.approvalGroupSupplierAccessGridContainer);
        gridConfig.columns = this.approvalGroupSupplierAccessService.getListGridColumns(this.vari[0]);
        gridConfig.export = {
            "enabled": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.supplierAccessGridComponent.getGridInstance();

            if (this.approvalGroupSupplierAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.currentSelectedSupplierAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes([0]);
                    let supplierAccessRowData = e.component.getSelectedRowsData()[0];
                    if (supplierAccessRowData) {
                        this.currentSelectedSupplierAccessRecord = supplierAccessRowData;
                    }
                } else {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.approvalGroupSupplierAccessGridData  = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.approvalGroupSupplierAccessGridData = items;
                            if (!this.domain.firstLoad) {
                                this.currentSelectedSupplierAccessRecord = this.approvalGroupSupplierAccessGridData[0];
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = this.supplierAccessGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.supplierAccessGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadApprovalGroupSupplierAccess() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.approvalGroup) {
            let params: ApprovalGroupSuppRelRequestDTO = {
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "businessUnit":  this.userData.businessUnit
            };

            return firstValueFrom(this.approvalGroupSupplierAccessService.getApprovalGroupSupplierAccessList(params))
                .then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateGridAndCurrentRecord(data);
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.supplierAccessGridComponent.getGridInstance();;
        if (dataGrid) {
            dataGrid.selectRows([this.currentSelectedSupplierAccessRecord], false);
        }
    }

    addOrDeleteSupplierAccess(isDelete) {
        if (isDelete) {
            let deletedRowIndex;
            let deletedSupplierAccess = this.currentSelectedSupplierAccessRecord;
            let index = this.addOrDeleteSupplierAccessData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
            if (index > -1) {
                this.addOrDeleteSupplierAccessData.splice(index, 1);
                deletedRowIndex = this.approvalGroupSupplierAccessGridData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
                this.approvalGroupSupplierAccessGridData.splice(deletedRowIndex, 1);
                deletedRowIndex--;
            } else {
                deletedRowIndex = this.approvalGroupSupplierAccessGridData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
                this.approvalGroupSupplierAccessGridData.splice(deletedRowIndex, 1);
                this.addOrDeleteSupplierAccessData.push({
                    "gApprGrpSuppRelPk": this.currentSelectedSupplierAccessRecord.gApprGrpSuppRelPk,
                    "deleted":           true,
                    "businessUnit":      this.userData.businessUnit
                });
                deletedRowIndex--;
            }
            if (deletedRowIndex < 0) {
                deletedRowIndex = 0;
            }
            this.currentSelectedSupplierAccessRecord = (deletedRowIndex < lodash.size(this.approvalGroupSupplierAccessGridData)) ?  this.approvalGroupSupplierAccessGridData[deletedRowIndex] : null;
            this.changeSelectedRow();
            this.dataModified();
        } else {
           
            this.supplierFindForm.loadComponent().then(element => element.showFindForm());
        }
    }

    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        let data = rows[0]
        this.angularDataService.getCurrentDBTime().subscribe(result => {
            let isDuplicate = this.approvalGroupSupplierAccessGridData &&
                this.approvalGroupSupplierAccessGridData.some(row => (row.supplierNumber === data.supplierNumber && (this.activateBySiteCode? row.siteCode === data.siteCode: true)));

            if (isDuplicate) {
                let warningMessage = this.vari[0].DUPLICATE_SUPPLIER_FOR_APPROVAL_GROUP;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data && data.supplierNumber) {
                let newSupplierAccess: any = {
                    "supplierNumber": data.supplierNumber,
                    "supplierName":   data.vName,
                    "whoModified":    this.angularDataService.getUser().getUserData().loginId,
                    "dateModified":   result.currentDate,
                    "siteCode":       this.activateBySiteCode ? data.siteCode : 'N/A',
                    "deleted":        false,
                    "approvalGroup":  this.domain.currentSelectedRecord.approvalGroup,
                    "businessUnit":   this.userData.businessUnit
                };

                this.addOrDeleteSupplierAccessData.push({
                    "approvalGroup":  this.domain.currentSelectedRecord.approvalGroup,
                    "supplierNumber": data.supplierNumber,
                    "siteCode":       this.activateBySiteCode ? data.siteCode : 'N/A',
                    "deleted":        false,
                    "businessUnit":   this.userData.businessUnit
                });
                this.currentSelectedSupplierAccessRecord = newSupplierAccess;
                this.changeSelectedRow();
                this.approvalGroupSupplierAccessGridData.push(newSupplierAccess);
                this.dataModified();
                this.supplierAccessGridComponent.getGridInstance().refresh();
            }
        });
    }

    getAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.supplierHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.approvalGroupSupplierAccessService.getAuditGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = this.supplierHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.supplierAccessGridHelper.getToolBarConfig(gridConfig.columns);
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };

        return gridConfig;
    }

    openAuditTrailModal() {
        this.supplierHistoryGridConfig = this.getAuditTrailGridConfig();
        let params: ApprovalGroupSuppRelRequestDTO = {
            "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":  this.userData.businessUnit
        };
        this.supplierHistoryData = [];
        this.approvalGroupSupplierAccessService.getApprovalGroupSupplierAccessAuditList(params).subscribe(data => {
            let message = this.getVariMessage(data.message);
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.approvalGroupSupplierAccessList) > 0) {
                    this.supplierHistoryData = data.approvalGroupSupplierAccessList;
                } else {
                    this.supplierHistoryData = [];
                }
            }
        });
        showModal("#supplierAccessAuditTrail");
    }

    saveChanges() {
        let params: ApprGrSuppRelAddDeleteRequestDTO = {
            "apprGrSuppRelRecordList": this.addOrDeleteSupplierAccessData,
            "businessUnit":            this.userData.businessUnit,
            "approvalGroup":           this.domain.currentSelectedRecord.approvalGroup
        };
        this.approvalGroupSupplierAccessService.addOrDeleteApprGrSuppRel(params).subscribe(data => {
            let message = this.getVariMessage(data.message);
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateSaveDataFlags();
                this.addOrDeleteSupplierAccessData = [];
                this.updateGridAndCurrentRecord(data);
            }
        });
    }

    cancelEditMode() {
        this.updateSaveDataFlags();
        this.addOrDeleteSupplierAccessData = [];
        this.loadApprovalGroupSupplierAccess();
    }

    updateSaveDataFlags() {
        this.domain.saveDataDisable = true;
        this.domain.recordEdited = false;
    }

    updateGridAndCurrentRecord(data) {
        if (lodash.size(data.approvalGroupSupplierAccessList) > 0) {
            this.approvalGroupSupplierAccessGridData = data.approvalGroupSupplierAccessList;
            this.currentSelectedSupplierAccessRecord = this.approvalGroupSupplierAccessGridData[0];
            this.domain.approvalGroupHasSupplier = true;
            this.domain.currentSelectedRecord.forceLoginidUse = 'F';
        } else {
            this.approvalGroupSupplierAccessGridData = [];
            this.currentSelectedSupplierAccessRecord = null;
            this.domain.approvalGroupHasSupplier = false;
        }
    }

    addDeleteDisableForSupplierAccess() {
        return !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.approvalGroup
         || this.checkScreenIsViewOnly();
    }

    checkScreenIsViewOnly() {
        return this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit || !this.userData.menuAccessMap.ACfrmGApprGroups330 ||
        this.userData.menuAccessMap.ACfrmGApprGroups330.accessType != "E";
    }
    
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.domain.saveDataDisable && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

