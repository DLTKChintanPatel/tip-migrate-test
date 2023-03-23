import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmQualitativeAnalysisService } from "./smQualitativeAnalysis.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { getGridInstance, GridComponent, gridGetSelectedRowsDataAll } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SrQICRanksAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksAuditRequestDTO.model';
import { SrQICRanksSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksSaveRequestDTO.model';
import { SrQICRanksRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';

@Component({
    selector: 'sm-qualitative-analysis',
    templateUrl: './smQualitativeAnalysis.html'
})
export class SmQualitativeAnalysisComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smQAGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGridConfig: TipGridConfig<any>;
    smQAGridHelper: GridHelper;
    smQAGridData: any[];
    smQAAuditGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGridConfig: TipGridConfig<any>;
    smQAAuditGridHelper: GridHelper;
    smQAAuditGridData: any[];
    commentAttachSettings: TipAttachmentSettings;
    auditAttachmentSettings: TipAttachmentSettings;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmQualitativeViewOnly: boolean;
    totalScore: number;
    totalWeight: number;
    @ViewChild("commentAttachment") commentAttachment: TipAttachmentBarComponent;
    @ViewChild('smQAGrid') smQAGrid: GridComponent;
    @ViewChild('smQAAuditGrid') smQAAuditGrid: GridComponent;
    originalSmQAGridData: any[];
    selectedQaRowIndex: number;
    targetRow: any;
    siteCode: any;
    selectedRow: any;
    selectedRowAudit: any;
    recordEdited: boolean;
    
    constructor(public smQAService: SmQualitativeAnalysisService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smQualitativeAnalysis", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smQAGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GRID_CONTAINER;
        this.smQAAuditGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_AUDIT_GRID_CONTAINER;
        this.smQAGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
        this.smQAAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_AUDIT_GENERIC_NAME;
        // this.smPwadmin = this.domain.getSmPwadmin();
        this.targetRow = null;
        if (!this.domain.accessMap.qic) {
            //// should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.qic == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmQualitativeViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmQualitativeViewOnly;
        this.totalScore = 0;
        this.smQAGridData = [];
        this.smQAAuditGridData = [];
        this.originalSmQAGridData = [];
        this.selectedQaRowIndex = null;
        this.activate();
        this.initAttachmentBars();

        
        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            this.loadQAData();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            this.commentAttachSettings.attachmentGrp = 0;
            // this.commentsText = '';
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmQualitativeViewOnly = !this.userCanEdit;
                if (this.isSmQualitativeViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.selectedQaRowIndex = null;

            this.loadQAData();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE',() => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL',() => {
            this.loadQAData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smQAGridHelper = new GridHelper(this.dataService, this.smQAGridContainer, this.smQAGenericName, this.smQAGrid.getGridInstance());
        this.smQAAuditGridHelper = new GridHelper(this.dataService, this.smQAAuditGridContainer, this.smQAAuditGenericName, this.smQAAuditGrid.getGridInstance());
        this.smQAGridConfig = this.getListGridConfig();
        this.smQAAuditGridConfig = this.getAuditListGridConfig();
    }

    activate() {
        super.activate();
        this.loadQAData();
        this.applyMenuItemAccess();
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            "isViewOnly":          this.isSmQualitativeViewOnly,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.auditAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
        super.setupAttachBars(this.auditAttachmentSettings);
    }

    loadQAData() {
        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T') {
            if (this.domain.getCurrentSiteCode()) {
                this.siteCode = this.domain.getCurrentSiteCode();
            } else {
                this.siteCode = null;
            }
        } else {
            //// Not sure on this one...
            this.siteCode = this.userData.businessUnitObj.defaultSiteCode;
        }
        let params: SrQICRanksRequestDTO = {
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.siteCode,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "srCategory":               this.domain.getCurrentSupplier().srCategory,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        this.smQAService.getQualitativeAnalysisData(params).subscribe(data => {
            $log.info('getQualitativeAnalysisData', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                let result = this.calculateIndividualScore(data);
                this.smQAGridData = result.srQICRanksList;
                this.originalSmQAGridData = lodash.cloneDeep(this.smQAGridData);
                this.calculateTotalScore();
                this.calculateTotalWeight();
            }
        });
    }

    dataModified() {
        this.recordEdited = true;
    }

    getAuditListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();  ////Load default config from Grid Component
        gridConfig.columnAutoWidth = true;
        gridConfig['columns'] = this.smQAService.getListGridColumns(this.vari[0], true);
        gridConfig['editing'] =  {
            "mode": 'cell'
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            e.component.selectRows(e.key, false);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.getMemoAndAttachmentAudit();
        };

        gridConfig.stateStoring = this.smQAAuditGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smQAAuditGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();   ////Load default config from Grid Component
        gridConfig['columns'] = this.smQAService.getListGridColumns(this.vari[0], this.isSmQualitativeViewOnly);
        gridConfig['editing'] =  {
            "mode": 'cell'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 || this.selectedQaRowIndex == null) {
                e.component.selectRowsByIndexes([0]);
                this.selectedQaRowIndex = 0;
            } else if (this.selectedQaRowIndex != null) {
                e.component.selectRowsByIndexes([this.selectedQaRowIndex]);
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            this.selectedQaRowIndex = e.rowIndex;
            e.component.selectRows(e.key, false);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        gridConfig['onRowUpdated'] = (e) =>{
            $log.info('onRowUpdated', e);
            //// this.saveTaskPlans(true);
            //// this.isRowUpdated = true;
        };
        gridConfig['onRowUpdating'] = (e) =>{
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if (e.newData.rank != null && e.newData.rank > 0 && e.newData.rank <= 100) {
                e.cancel = false;
                e.key.rank = e.newData.rank;
                e.key.score = (e.key.qicWeight / 100) * e.key.rank;
                this.calculateTotalScore();
                //// this.saveData();
            } else {
                this.showMessageBox('ENTER_RANK_IN_RANGE', MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
                //// e.cancel = false;
            }
            //// this.setMemoAndAttachment();
            this.dataModified();
        };
        gridConfig['onSelectionChanged'] = (e) => {
            this.targetRow = e.currentDeselectedRowKeys[0];
            this.selectedQaRowIndex = this.smQAGridData.indexOf(e.selectedRowsData[0]);
            if (this.targetRow) {
                TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars()).then(() => {
                    this.targetRow = null;
                    this.getMemoAndAttachment();
                });
            } else {
                this.getMemoAndAttachment();
            }
        };
        gridConfig.stateStoring = this.smQAGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smQAGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return [ this.commentAttachment ];
    }

    saveData() {
        TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars()).then(() => {
            //// this.setMemoAndAttachment();
            let params: SrQICRanksSaveRequestDTO = {
                "srQicRanksList": this.smQAGridData,
                "businessUnit":   this.userData.businessUnit,
                "srCategory":     this.domain.getCurrentSupplier().srCategory,
                "supplierNumber": this.domain.currentSupplierNumber,
                "siteCode":       this.siteCode
            };

            this.smQAService.saveSmQICRanks(params).subscribe(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let result = this.calculateIndividualScore(data);
                    this.smQAGridData = result.srQICRanksList;
                    this.originalSmQAGridData = lodash.cloneDeep(this.smQAGridData);
                    this.calculateTotalScore();
                    this.domain.dataEdited = false;
                    this.recordEdited = false;
                }
            });
        });
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smQAGridContainer);
        return rows[0];
    }

    getSelectedRowAudit() {
        let rows = gridGetSelectedRowsDataAll(this.smQAAuditGridContainer);
        return rows[0];
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBars()).then(() => {
            this.smQAGridData = lodash.cloneDeep(this.originalSmQAGridData);
            this.recordEdited = false;
            let dataGrid = getGridInstance(this.smQAGridContainer);
            if (dataGrid) {
                dataGrid.refresh();
            }
        });
    }

    getMemoAndAttachment() {
        let row = this.getSelectedRow();
        if (row != null) {
            this.selectedRow = row;
            this.commentAttachSettings.attachmentGrp = this.selectedRow.attachmentGrp;
            //// this.commentText = row.commentText;
        }
    }

    getMemoAndAttachmentAudit() {
        let row = this.getSelectedRowAudit();
        if (row != null) {
            this.selectedRowAudit = row;
            this.auditAttachmentSettings.attachmentGrp = this.selectedRowAudit.attachmentGrp;
        }
    }

    memoChanged() {
        let row = this.getSelectedRow();
        if (row != null) {
            row.commentsRevised = true;
            //// row.commentText = this.selectedRow.commentText;
        }
        this.recordEdited = true;
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.attachmentGrp = attachmentGrp;
        }
        this.recordEdited = true;
    }

    calculateTotalScore() {
        let totalScore = 0;
        if (this.smQAGridData) {
            for (let i = 0;i < this.smQAGridData.length;i++) {
                //// this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalScore = totalScore + this.smQAGridData[i].score;
            }
        }
        this.totalScore = totalScore;
    }

    calculateIndividualScore(data) {
        if (data.srQICRanksList) {
            for (let i = 0;i < data.srQICRanksList.length;i++) {
                data.srQICRanksList[i].score =  (data.srQICRanksList[i].qicWeight / 100) * data.srQICRanksList[i].rank;
            }
        }
        return data;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmQualitativeViewOnly = true;
        this.gridCanEdit = false;
    }

    calculateTotalWeight() {
        let totalWeight = 0;
        if (this.smQAGridData) {
            for (let i = 0;i < this.smQAGridData.length;i++) {
                //// this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalWeight = totalWeight + this.smQAGridData[i].qicWeight;
            }
        }
        this.totalWeight = totalWeight;
    }

    getSrQicRanksAuditTrail() {
        let dataGrid = getGridInstance(this.smQAGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        //// error if none selected
        if (!rows || rows.length == 0) {
            this.showMessageBox('AT_LEAST_ONE_ROW', MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.smQAAuditGridConfig = this.getAuditListGridConfig();
        this.auditAttachmentSettings.attachmentGrp = 0;
        let row = rows[0];
        let params: SrQICRanksAuditRequestDTO = {};
        params.businessUnit = row.businessUnit;
        params.supplierNumber = row.supplierNumber;
        params.srCategory = row.srCategory;
        params.siteCode = row.siteCode;
        params.qicCode = row.qicCode;

        this.smQAService.getSrQicRanksAudit(params).subscribe(data => {
            $log.info('getSrQicRanksAudit', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.smQAAuditGridData = data.srQICRanksAuditList;
                showModal('#auditModal');
            }
        });
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.dataEdited || this.recordEdited) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox("WARN_ON_NAVIGATION", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBars()).then(() => {
                                this.domain.dataEdited = false;
                                this.recordEdited = false;
                                this.domain.isCreating = false;
                                // this.cancelClick();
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