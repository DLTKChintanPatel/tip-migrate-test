import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmQualitativeAnalysisService } from "./smQualitativeAnalysis.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AdditionalDmWhereUsedData, TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SrQICRanksAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksAuditRequestDTO.model';
import { SrQICRanksSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksSaveRequestDTO.model';
import { SrQICRanksRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { SrQicRanks } from 'src/sm_client/app/common/dataservice/domain/srQicRanks.model';
import { SrQicRanksAudit } from 'src/sm_client/app/common/dataservice/domain/srQicRanksAudit.model';
import { SrQICRanksResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksResponseDTO.model';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, RowClickEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'sm-qualitative-analysis',
    templateUrl: './smQualitativeAnalysis.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent,
        GridComponent,
    ]
})
export class SmQualitativeAnalysisComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smQAGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGridConfig = signal<TipGridConfig<SrQicRanks>>(null);
    smQAGridHelper: GridHelper;
    smQAGridData = signal<SrQicRanks[]>([]);
    smQAAuditGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGridConfig = signal<TipGridConfig<SrQicRanksAudit>>(null);
    smQAAuditGridHelper: GridHelper;
    smQAAuditGridData = signal<SrQicRanksAudit[]>([]);
    originalSmQAGridData: SrQicRanks[];
    targetRow: SrQicRanks;
    selectedRow: SrQicRanks;
    selectedRowAudit: SrQicRanksAudit;
    commentAttachSettings: TipAttachmentSettings;
    auditAttachmentSettings: TipAttachmentSettings;
    siteCode: string;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmQualitativeViewOnly = signal<boolean>(false);
    recordEdited: boolean;
    selectedQaRowIndex: number;
    totalScore = signal<number>(0);
    totalWeight = signal<number>(0);

    commentAttachment = viewChild.required<TipAttachmentBarComponent>("commentAttachment");
    smQAGrid = viewChild.required<GridComponent>('smQAGrid');
    smQAAuditGrid = viewChild.required<GridComponent>('smQAAuditGrid');

    constructor(public smQAService: SmQualitativeAnalysisService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, router: Router) {
        super("smQualitativeAnalysis", domain, tipSharedService, notificationService, supplierMasterService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smQAGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GRID_CONTAINER;
        this.smQAAuditGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_AUDIT_GRID_CONTAINER;
        this.smQAGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
        this.smQAAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_AUDIT_GENERIC_NAME;
        if (!this.domain.accessMap.tsQualitativeAnalysis7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsQualitativeAnalysis7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmQualitativeViewOnly.set(this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmQualitativeViewOnly();
        this.totalScore.set(0);
        this.smQAGridData.set([]);
        this.smQAAuditGridData.set([]);
        this.originalSmQAGridData = [];
        this.selectedQaRowIndex = -1;
        this.targetRow = null;
        this.selectedRow = {};
        this.selectedRowAudit = {};
        this.activate();
        this.initAttachmentBars();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED', () => {
            this.commentAttachSettings.attachmentGrp = 0;
            this.commentAttachSettings.isViewOnly = true;
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmQualitativeViewOnly.set(!this.userCanEdit);
                if (this.isSmQualitativeViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }
            this.selectedQaRowIndex = -1;
            this.loadQAData();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED', () => {
            this.commentAttachSettings.attachmentGrp = 0;
            this.commentAttachSettings.isViewOnly = true;
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmQualitativeViewOnly.set(!this.userCanEdit);
                if (this.isSmQualitativeViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }
            this.selectedQaRowIndex = -1;
            this.loadQAData();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            this.loadQAData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smQAGridHelper = new GridHelper(this.angularDataService, this.smQAGridContainer, this.smQAGenericName, this.smQAGrid().getGridInstance());
        this.smQAAuditGridHelper = new GridHelper(this.angularDataService, this.smQAAuditGridContainer, this.smQAAuditGenericName, this.smQAAuditGrid().getGridInstance());
        this.smQAGridConfig.set(this.getListGridConfig());
    }

    activate(): void {
        super.activate();
        this.loadQAData();
        this.applyMenuItemAccess();
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRtsQualitativeAnalysis7?.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmQualitativeViewOnly.set(true);
        this.gridCanEdit = false;
    }

    initAttachmentBars(): void {
        this.commentAttachSettings = {
            "isViewOnly":          this.isSmQualitativeViewOnly() || this.selectedQaRowIndex < 0,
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

    loadQAData(): void {
        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T') {
            if (this.domain.getCurrentSiteCode()) {
                this.siteCode = this.domain.getCurrentSiteCode();
            } else {
                this.siteCode = null;
            }
        } else {
            // Not sure on this one...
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
                let result: SrQICRanksResponseDTO = this.calculateIndividualScore(data);
                this.smQAGridData.set(result.srQICRanksList);
                this.originalSmQAGridData = lodash.cloneDeep(this.smQAGridData());
                this.calculateTotalScore();
                this.calculateTotalWeight();
            }
        });
    }

    calculateTotalScore(): void {
        this.totalScore.set(0);
        this.smQAGridData()?.forEach(row => this.totalScore.set(this.totalScore() + row.score));
    }

    calculateIndividualScore(data: SrQICRanksResponseDTO): SrQICRanksResponseDTO {
        data.srQICRanksList?.forEach(item => item.score =  (item.qicWeight / 100) * item.rank);
        return data;
    }

    calculateTotalWeight(): void {
        this.totalWeight.set(0);
        this.smQAGridData()?.forEach(row => this.totalWeight.set(this.totalWeight() + row.qicWeight));
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<SrQicRanks> {
        let gridConfig: TipGridConfig<SrQicRanks> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smQAService.getListGridColumns(this.lang(), this.isSmQualitativeViewOnly());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SrQicRanks, SrQicRanks>) => {
            superOnContentReady(e);
            if(lodash.size(this.smQAGridData)) {
                let keys: SrQicRanks[] = e.component.getSelectedRowKeys();
                if (keys.length == 0 || this.selectedQaRowIndex < 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedQaRowIndex = 0;
                } else if (this.selectedQaRowIndex >= 0) {
                    e.component.selectRowsByIndexes([this.selectedQaRowIndex]);
                }
            } else {
                this.selectedQaRowIndex = -1;
            }
        };
        gridConfig.onCellClick = (e: CellClickEvent<SrQicRanks, SrQicRanks>) => {
            $log.info('onCellClick ', e);
            this.selectedQaRowIndex = e.rowIndex ? e.rowIndex : -1;
            e.component.selectRows([e.key], false);
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SrQicRanks, SrQicRanks>) => {
            this.targetRow = e.currentDeselectedRowKeys[0];
            this.selectedQaRowIndex = this.smQAGridData().indexOf(e.selectedRowsData[0]);
            if (this.targetRow) {
                TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars()).then(() => {
                    this.targetRow = null;
                    this.getMemoAndAttachment();
                });
            } else {
                this.getMemoAndAttachment();
            }
        };
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<SrQicRanks, SrQicRanks>) => {
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if (e.newData.rank != null && e.newData.rank > 0 && e.newData.rank <= 100) {
                e.cancel = false;
                e.key.rank = e.newData.rank;
                e.key.score = (e.key.qicWeight / 100) * e.key.rank;
                this.calculateTotalScore();
            } else {
                this.showMessageBox('ENTER_RANK_IN_RANGE', MESSAGE_DIALOG_BOX.OK);
                e.component.cancelEditData();
            }
        };
        gridConfig.onRowUpdated = (e: RowUpdatedEvent<SrQicRanks, SrQicRanks>) => {
            $log.info('onRowUpdated', e);
            this.recordEdited = true;
        };
        gridConfig.stateStoring = this.smQAGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smQAGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getSelectedRow(): SrQicRanks {
        let rows: SrQicRanks[] = this.smQAGrid().getGridInstance().getSelectedRowsData();
        return rows[0];
    }

    getMemoAndAttachment(): void {
        let row: SrQicRanks = this.getSelectedRow();
        if (row != null) {
            this.selectedRow = row;
            this.commentAttachSettings.attachmentGrp = this.selectedRow.attachmentGrp;
            this.commentAttachSettings.isViewOnly = this.isSmQualitativeViewOnly() || this.selectedQaRowIndex < 0;
        } else {
            this.selectedRow = {};
        }
    }

    memoChanged(): void {
        let row: SrQicRanks = this.getSelectedRow();
        if (row != null) {
            row.commentsRevised = true;
        }
        this.recordEdited = true;
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row: SrQicRanks = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.attachmentGrp = attachmentGrp;
        }
        this.recordEdited = true;
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return [ this.commentAttachment() ];
    }

    saveData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars()).then(() => {
            let params: SrQICRanksSaveRequestDTO = {
                "srQicRanksList": this.smQAGridData(),
                "businessUnit":   this.userData.businessUnit,
                "srCategory":     this.domain.getCurrentSupplier().srCategory,
                "supplierNumber": this.domain.currentSupplierNumber,
                "siteCode":       this.siteCode
            };

            this.smQAService.saveSmQICRanks(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    let result: SrQICRanksResponseDTO = this.calculateIndividualScore(data);
                    this.smQAGridData.set(result.srQICRanksList);
                    this.originalSmQAGridData = lodash.cloneDeep(this.smQAGridData());
                    this.calculateTotalScore();
                    this.domain.dataEdited = false;
                    this.recordEdited = false;
                }
            });
        });
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBars()).then(() => {
            this.smQAGridData.set(lodash.cloneDeep(this.originalSmQAGridData));
            this.recordEdited = false;
            let dataGrid: dxDataGrid = this.smQAGrid().getGridInstance();
            if (dataGrid) {
                dataGrid.refresh();
            }
        });
    }

    getSrQicRanksAuditTrail(): void {
        let rows: SrQicRanks[] = this.smQAGrid().getGridInstance().getSelectedRowsData();
        if (!rows || rows.length == 0) {
            this.showMessageBox('AT_LEAST_ONE_ROW', MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.smQAAuditGridConfig.set(this.getAuditListGridConfig());
        this.auditAttachmentSettings.attachmentGrp = 0;
        let params: SrQICRanksAuditRequestDTO = {};
        params.businessUnit = rows[0].businessUnit;
        params.supplierNumber = rows[0].supplierNumber;
        params.srCategory = rows[0].srCategory;
        params.siteCode = rows[0].siteCode;
        params.qicCode = rows[0].qicCode;

        this.smQAService.getSrQicRanksAudit(params).subscribe(data => {
            $log.info('getSrQicRanksAudit', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.smQAAuditGridData.set(data.srQICRanksAuditList);
                showModal('#auditModal');
            }
        });
    }

    getAuditListGridConfig(): TipGridConfig<SrQicRanksAudit> {
        let gridConfig: TipGridConfig<SrQicRanksAudit> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smQAService.getListGridColumns(this.lang(), true);
        gridConfig.editing =  {
            "mode": 'cell'
        };
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SrQicRanksAudit, SrQicRanksAudit>) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: SrQicRanksAudit[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onCellClick = (e: CellClickEvent<SrQicRanksAudit, SrQicRanksAudit>) => {
            $log.info('onCellClick ', e);
            e.component.selectRows([e.key], false);
        };
        gridConfig.onRowClick = (e: RowClickEvent<SrQicRanksAudit, SrQicRanksAudit>) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows([e.key], true);
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SrQicRanksAudit, SrQicRanksAudit>) => {
            $log.info('onSelectionChanged', e);
            this.getMemoAndAttachmentAudit();
        };
        gridConfig.stateStoring = this.smQAAuditGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smQAAuditGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getSelectedRowAudit(): SrQicRanksAudit {
        let rows: SrQicRanksAudit[] = this.smQAAuditGrid().getGridInstance().getSelectedRowsData();
        return rows[0];
    }

    getMemoAndAttachmentAudit(): void {
        let row: SrQicRanksAudit = this.getSelectedRowAudit();
        if (row != null) {
            this.selectedRowAudit = row;
            this.auditAttachmentSettings.attachmentGrp = this.selectedRowAudit.attachmentGrp;
        }
    }

    updateDmWhereUsedList(): void {
        const commentSettings = this.commentAttachment().settings();
        this.commentAttachSettings = {
            ...commentSettings,
            prevAttachGrp: commentSettings.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null, "Qualitative Comments", this.domain.currentSupplier.supplier),
            dmWhereUsedDTOList: []
        };
        for (let savedRow of this.smQAGridData() ) {
            let prevRow = this.originalSmQAGridData?.find(row => row.qicCode == savedRow.qicCode);
            let additionalDmWhereUsedData: AdditionalDmWhereUsedData = {
                paramTypeCode: null,
                partAssetNum: null,
                critTaskSerial: null,
                attachBarName: "Qualitative Comments",
                seqSuppNum: this.domain.currentSupplier.supplier
            }
            if (!prevRow || savedRow.attachmentGrp != prevRow.attachmentGrp) {
                this.commentAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachmentGrp : 0,
                    attachmentGrp: savedRow.attachmentGrp,
                    moduleType:    this.commentAttachSettings.moduleType,
                    businessUnit:  this.commentAttachSettings.businessUnit,
                    ...additionalDmWhereUsedData,
                });
            }
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachSettings],
            this.commentAttachment().attachmentService,
            this.commentAttachment().lang()
        );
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
}
