'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal, effect, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { GtMasterTestStationService } from "./gtMasterTestStation.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GtTstStationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTstStationRequestDTO.model';
import { GtTstStationRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtTstStationRequestListDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from './../../../../sharedTools/LazyLoadedChildHelper';
import { GtTestStationAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTestStationAuditRequestDTO.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtTestStaionAuditTrailObj } from 'src/sm_client/app/common/dataservice/dto/gtTestStaionAuditTrailObj.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { GtTstStationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtTstStationResponseDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

export interface GtTstStationResponseDTOExtendedType extends GtTstStationResponseDTO {
    dateModified?: string;
    isNew?: boolean;
}

@Component({
    selector: 'gt-master-test-station',
    templateUrl: './gtMasterTestStation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        AssetNumberFindFormComponent,
        DxTextBoxModule,
        TipAttributeDirectivesModule
    ]
})
export class GtMasterTestStationComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridTestStationListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridTestStationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    testStationAuditTrailGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    testStationAuditTrailGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridDataCopyBeforeInserting: GtTstStationResponseDTO[];
    relationDataEdited: boolean;
    tabViewOnly: boolean;
    gridCanEdit: boolean;
    gtMasterTestStationListGridData: GtTstStationResponseDTO[];
    useAsTestStation: boolean;
    testStationNewRecord: boolean = false;
    currentTestStationSelectedRecord: GtTstStationResponseDTOExtendedType;
    multiSelectProgramFindForm: boolean;
    disableDeleteButton: boolean;
    relationNewRecord: boolean;
    masterTestStationRecordIndex: number;
    currentTestStationSelectedRecordCopy: GtTstStationResponseDTO;
    LocationGridkey: GtTstStationResponseDTOExtendedType;
    oldRecord: GtTstStationResponseDTOExtendedType;
    goingToStateWithoutSaving: string;
    testStationAuditTrailData: GtTestStaionAuditTrailObj[];
    assetNumberList: GtMaster[];
    testStationListGridHelper: GridHelper;
    testStationAuditTrailGridHelper: GridHelper;
    testStationListConfig: TipGridConfig<GtTstStationResponseDTO>;
    testStationAuditTrailGridConfig: TipGridConfig<GtTstStationResponseDTO>;

    testStationListGridComponent = viewChild.required<GridComponent>('testStationListGrid');
    testStationAuditTrailGridComponent = viewChild.required<GridComponent>('testStationAuditTrailGrid');

    assetNumberFindFormRef = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();

    constructor(private gtMasterTestStationService: GtMasterTestStationService, public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain,
        private cdr: ChangeDetectorRef,
        router: Router) {
        super("gtMasterTestStation", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.assetNumberFindFormRef();
            if (component) {
                this.assetNumberFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();

        this.oldRecord = {};
        this.gridDataCopyBeforeInserting = [];
        this.relationDataEdited = false;
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsTestStation232");
        this.gridCanEdit = !this.tabViewOnly;

        this.gtMasterTestStationListGridData = [];
        if (this.domain.currentSelectedRecord()) {
            this.getMasterTestStation();
            if (this.domain.gtMaster) {
                this.domain.gtMaster.useAsTstStation = this.domain.currentSelectedRecord().useAsTstStation;
            }
        }
        this.getStockRoomLocationsList();

        this.gridTestStationListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_TEST_LIST_GRID_CONTAINER;
        this.gridTestStationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_TEST_LIST_GENERIC_NAME;
        this.testStationAuditTrailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TEST_STATION_AUDIT_TRAIL_CONTAINER;
        this.testStationAuditTrailGenericName = GRID_CONTAINERS_GENERIC_NAMES.TEST_STATION_AUDIT_TRAIL_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveGtMasterDataToDb();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getMasterTestStation();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getStockRoomLocationsList();
            this.getMasterTestStation();
        });

        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getStockRoomLocationsList();
            this.getMasterTestStation();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.testStationListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridTestStationListContainer, this.gridTestStationListGenericName, this.testStationListGridComponent().getGridInstance());
        this.testStationListConfig = this.getMasterTestListGridConfigs();

        this.testStationAuditTrailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.testStationAuditTrailGridContainer, this.testStationAuditTrailGenericName, this.testStationAuditTrailGridComponent().getGridInstance());
    }

    dataModified() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.relationDataEdited = true;
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    disSaveCancleBtn() {
        if (!this.relationDataEdited) {
            return true;
        }
    }

    getMasterTestStation() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            let params: GtTstStationRequestDTO = {
                "toolNum":      this.domain.currentSelectedRecord().toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterTestStationService.getgtMasterTestStation(params)
                .subscribe(data=>{
                    if (data.message) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.testStationData = data.gtTstStationList;
                        this.gtMasterTestStationListGridData = this.domain.testStationData;
                        this.useAsTestStation = true;
                        this.relationDataEdited = false;
                        // OnPush: the New (+) button binds on !useAsTestStation. This success handler
                        // runs in an async HTTP callback, so without an explicit markForCheck() the
                        // button's [disabled] binding isn't re-evaluated until the next CD tick
                        // (e.g. clicking Insert Multiple). Flag the view dirty so + enables immediately.
                        this.cdr.markForCheck();

                        if (!this.domain.viewOnly()) {
                            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                            this.checkRecordLockStatus(this.domain.currentSelectedRecord().toolNum).then(data => {
                                if (!this.objectIsEmpty(data)) {
                                    if (data.message) {
                                        this.warningMessage = this.getVariMessage(data.message);
                                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else if (data.isLocked && this.domain.lockedByOther) {
                                        this.domain.viewOnly.set(true);
                                        this.tabViewOnly = true;
                                        if (data.lockedBy != this.userData.loginId) {
                                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                        }
                                    } else {
                                        if (this.notificationService) {
                                            this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                        }
                                    }
                                }
                            });
                        }
                        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                            if (this.notificationService) {
                                this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                            }
                        }
                    }
                });
        }
    }

    updateGridRow() {
        let dataGrid = this.testStationListGridComponent().getGridInstance();
        dataGrid.selectRows([this.currentTestStationSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.masterTestStationRecordIndex, this.currentTestStationSelectedRecord);
    }

    addTestStation() {
        if (this.domain.recordEdited()) {
            this.warningMessage = this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.domain.gtMaster.useAsTstStation != 'T') {
            this.warningMessage = this.getVariMessage('PLEASE_MARK_THIS_TOOL_TO_BE_USED_AS_TEST_STATION_BEFORE_CONTINUING');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            //this.testStationDataEdited = true;
            this.testStationNewRecord = true;
            this.dataModified();
            let params = {
                "isNew":        true,
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterTestStationListGridData.push(params);
            this.currentTestStationSelectedRecord = params;
            this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.length - 1;
            this.updateGridRow()
        }
    }

    deleteTestStationData() {
        if (this.currentTestStationSelectedRecord && this.currentTestStationSelectedRecord.businessUnit) {
            this.warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
        }
    }

    deleteTestStation() {
        let params: GtTstStationRequestListDTO = {
            "gtTstStationRequestList": [],
            "toolNum":                 this.domain.currentSelectedRecord().toolNum
        };
        let gtTstStationRequest = {
            "gtMasterPk":   this.currentTestStationSelectedRecord.gtMasterPk,
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "subToolNum":   this.currentTestStationSelectedRecord.subToolNum,
            "businessUnit": this.currentTestStationSelectedRecord.businessUnit,
            "isDeleted":    true
        };
        params.gtTstStationRequestList.push(gtTstStationRequest);
        this.gtMasterTestStationService.saveAndUpdateGtTstStation(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                    super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
                }
                this.domain.testStationData = data.gtTstStationList;
                this.gtMasterTestStationListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                this.masterTestStationRecordIndex = Math.max(this.masterTestStationRecordIndex - 1, 0);
                this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] ? this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] : {};
                this.testStationListGridComponent().getGridInstance().refresh();
            }
        });
    }

    modelClickYes() {
        this.deleteTestStation();
    }

    saveTestStation() {
        let data = [];
        let param = {
            "gtMasterPk":     0,
            "subToolNum":     this.currentTestStationSelectedRecord.subToolNum ? this.currentTestStationSelectedRecord.subToolNum.toUpperCase() : null,
            "businessUnit":   this.currentTestStationSelectedRecord.businessUnit,
            "isNew":          this.currentTestStationSelectedRecord.isNew ? this.currentTestStationSelectedRecord.isNew : false,
            "gtTstStationPk": this.currentTestStationSelectedRecord.gtTstStationPk ? this.currentTestStationSelectedRecord.gtTstStationPk : 0,
            "location":       this.currentTestStationSelectedRecord.location
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveUpdateTestStation(data);
        }
    }

    saveUpdateTestStation(data) {
        let params: GtTstStationRequestListDTO = {
            "gtTstStationRequestList": [],
            "toolNum":                 this.domain.currentSelectedRecord().toolNum,
            "singleSelection":         !this.multiSelectProgramFindForm
        };
        let exists: boolean;
        for (let i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].subToolNum = lodash.cloneDeep(data[i].toolNum);
                data[i].isNew = true;
            }
            if (!isNullOrEmpty(data[i].subToolNum)) {
                exists = false;
                let duplicateCnt = 0;
                for (let j = 0; j < this.gtMasterTestStationListGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectProgramFindForm && data[i].isNew && this.gridDataCopyBeforeInserting[j].subToolNum && (this.gridDataCopyBeforeInserting[j].subToolNum == data[i].subToolNum)) {
                        exists = true;
                        break;
                    } else if (!this.multiSelectProgramFindForm && !data[i].isNew && this.gtMasterTestStationListGridData[j].subToolNum && (this.gtMasterTestStationListGridData[j].subToolNum == data[i].subToolNum)) {
                        duplicateCnt++;
                    } else if (this.multiSelectProgramFindForm && this.gtMasterTestStationListGridData[j].subToolNum == data[i].subToolNum) {
                        exists = true;
                        break;
                    }
                }
                if (duplicateCnt > 1) {
                    exists = true;
                }
                if (!exists) {
                    let gtTstStationRequest: GtTstStationRequestDTO = {
                        "gtMasterPk":     data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "toolNumDesc":    data[i].toolNumDesc,
                        "stockRoom":      data[i].stockRoom,
                        "locationCode":   data[i].locationCode,
                        "subToolNum":     data[i].subToolNum,
                        "whoModified":    this.userData.loginId,
                        "businessUnit":   data[i].businessUnit,
                        "isNew":          data[i].isNew ? data[i].isNew : false,
                        "location":       data[i].location,
                        "gtTstStationPk": data[i].gtTstStationPk ? data[i].gtTstStationPk : 0
                    };
                    params.gtTstStationRequestList.push(gtTstStationRequest);
                    // params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.warningMessage = this.lang().DUPLICATE_SUB_TOOL_NUM_EXIST;
                    let duplicateRecord = data[i];
                    let isMultiSelected = this.multiSelectProgramFindForm;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                        if (!isMultiSelected && duplicateRecord.isNew) {
                            this.rowCancelChanges();
                        }
                    });
                    if (data[i].gtMasterPk == 0) {
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
                }
            } else {
                exists = true;
                this.warningMessage = this.lang().ENTER_VALID_SUB_TOOL_NUMBER;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        if (!exists) {
            this.gtMasterTestStationService.saveAndUpdateGtTstStation(params).subscribe(result => {
                if (result.message) {
                    this.warningMessage = this.lang()[result.message] ? this.lang()[result.message] : result.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (result.gtTstStationList && result.gtTstStationList.length > 0) {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.testStationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.testStationData = result.gtTstStationList;
                    this.gtMasterTestStationListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] ? this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] : {};
                    this.testStationListGridComponent().getGridInstance().refresh();
                    super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
                }
            });
        }
    }

    rowCancelChanges() {
        this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        if (this.testStationNewRecord == true) {
            this.gtMasterTestStationListGridData.splice(this.masterTestStationRecordIndex, 1);
            if (this.gtMasterTestStationListGridData.length > 0) {
                if (this.masterTestStationRecordIndex == 0) {
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                } else {
                    this.masterTestStationRecordIndex--;
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                }
                let dataGrid = this.testStationListGridComponent().getGridInstance();
                dataGrid.selectRows([this.currentTestStationSelectedRecord], false);
            }
        } else {
            this.currentTestStationSelectedRecord = this.currentTestStationSelectedRecordCopy;
            this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] = this.currentTestStationSelectedRecordCopy;
        }
        this.relationDataEdited = false;
        this.testStationNewRecord = false;
        super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
    }

    getMasterTestListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridTestStationListContainer);
        gridConfig.columns = this.gtMasterTestStationService.getListGridColumns(this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling.mode = "standard";
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 0) {
                if (keys.length == 0 && !this.testStationNewRecord) {
                    e.component.selectRowsByIndexes([0]);
                    this.masterTestStationRecordIndex = 0;
                    this.currentTestStationSelectedRecord = (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 0) ? this.gtMasterTestStationListGridData[0] : {};
                } else {
                    this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                    e.component.selectRowsByIndexes([this.masterTestStationRecordIndex]);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.testStationNewRecord == false) {
                this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0]);
                this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0])];
            }  else {
                e.component.selectRowsByIndexes([this.masterTestStationRecordIndex]);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.currentTestStationSelectedRecord = e.data;
                    this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(e.data);
                }
                let dataGrid = this.testStationListGridComponent().getGridInstance();
                dataGrid.selectRows([this.currentTestStationSelectedRecord], false);
                if ((this.currentTestStationSelectedRecord.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            // BUG 2065707 FIX: Select the row when any cell is clicked (white space or ellipsis)
            // This ensures manual typing or find form updates save to the correct row
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.currentTestStationSelectedRecord = e.data;
                    this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(e.data);
                }
                let dataGrid = this.testStationListGridComponent().getGridInstance();
                dataGrid.selectRows([this.currentTestStationSelectedRecord], false);
            }

            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("subToolNum", "allowEditing", false);
                e.component.columnOption("locationCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("subToolNum", "allowEditing", true);
                e.component.columnOption("locationCode", "allowEditing", true);
            }
            if (this.relationDataEdited == false) {
                this.currentTestStationSelectedRecordCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    this.dataModified();
                    if (e.dataField == "location") {
                        e.row.data.location = args.value;
                    }
                };
                if (e.dataField == "subToolNum") {
                    // e.editorOptions.onValueChanged = function (args) {
                    //     $log.info('onValueChanged', args);
                    //     e.row.data.subToolNum = args.value;
                    //     this.dataModified();
                    // };
                }
            }
        };

        gridConfig.stateStoring = this.testStationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.testStationListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    onSubToolNumValueChanged(e: ValueChangedEvent,  options: ColumnEditCellTemplateData): void {
        let cellElement = GridComponent.getCellElement(options);
        if (e.value) {
            this.validateSubToolNum(e.value.toUpperCase(), options.rowIndex, cellElement);
        }
    }

    prevRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex > 0) {
            this.masterTestStationRecordIndex--;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    nextRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex < this.gtMasterTestStationListGridData.length - 1) {
            this.masterTestStationRecordIndex++;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    firstRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = 0;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    lastRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.length - 1;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    setRecord(record: GtTstStationResponseDTO) {
        this.currentTestStationSelectedRecord = record;
        this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        this.updateGridRow();
    }

    allowPrev() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable() && this.masterTestStationRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable() && this.masterTestStationRecordIndex < (this.gtMasterTestStationListGridData.length - 1)) ? true : false;
    }

    openGridAssetNumberFindForm(index: number) {
        if (this.gridCanEdit) {
            this.multiSelectProgramFindForm = false;
            let datagrid = this.testStationListGridComponent().getGridInstance();
            this.LocationGridkey = datagrid.getKeyByRowIndex(index);
            // if (this.relationDataEdited && this.LocationGridkey != this.currentTestStationSelectedRecord) {
            //     return;
            // }
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.gtMasterTestStationListGridData);
            this.oldRecord = this.LocationGridkey;
            this.multiSelectProgramFindForm = false;
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                // BUG 2065707 FIX: Select the row that the ellipsis was clicked for
                // This ensures that when the user updates the sub tool number via the find form,
                // the save operation will save the correct row's data
                this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[index];
                this.masterTestStationRecordIndex = index;
                datagrid.selectRows([this.currentTestStationSelectedRecord], false);

                datagrid.byKey(key).then(data => {
                    setTimeout(() => {
                        this.assetNumberFindForm.loadComponent().then(component => {
                            component.showFindForm();
                        });
                    }, 0);
                });
            }
        }
    }

    openAssetNumberFindForm() {
        if (this.domain.recordEdited()) {
            this.warningMessage = this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.domain.gtMaster.useAsTstStation != 'T') {
            this.warningMessage = this.getVariMessage('PLEASE_MARK_THIS_TOOL_TO_BE_USED_AS_TEST_STATION_BEFORE_CONTINUING');
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.multiSelectProgramFindForm = true;
            setTimeout(() => {
                this.assetNumberFindForm.loadComponent().then(component => {
                    component.showFindForm(this.multiSelectProgramFindForm);
                });
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(data) {
        if (this.multiSelectProgramFindForm) {
            this.saveUpdateTestStation(data.selectedRows);
        } else {
            this.setSubToolNumData(data.selectedRows[0]);
        }
    }

    showTestStationAuditTrail() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().businessUnit && this.domain.currentSelectedRecord().toolNum) {
            this.testStationAuditTrailGridConfig = this.getGridConfigForAuditTrail();
            this.testStationAuditTrailData = [];
            let params: GtTestStationAuditRequestDTO = {
                "businessUnit": this.domain.currentSelectedRecord().businessUnit,
                "toolNum":      this.domain.currentSelectedRecord().toolNum
            };

            this.gtMasterTestStationService.getTestStationAuditTrail(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.testStationAuditTrailData = data.testStationAuditTrailList;
                    showModal("#testStationAuditTrail");
                }
            });
        }
    }

    getGridConfigForAuditTrail() {
        let testStationAuditTrailGridConfig = GridComponent.getGridDefaultConfig(this.testStationAuditTrailGridContainer);
        testStationAuditTrailGridConfig.columns = this.gtMasterTestStationService.getAuditTrailGridColumns(this.lang());
        testStationAuditTrailGridConfig.height = 350;
        testStationAuditTrailGridConfig.stateStoring = this.testStationAuditTrailGridHelper.initGridStateStoring();
        testStationAuditTrailGridConfig.toolbar = this.testStationAuditTrailGridHelper.getToolBarConfig(testStationAuditTrailGridConfig.columns);
        return testStationAuditTrailGridConfig;
    }

    disableDeleteBtn() {
        return this.domain.recordEdited() || this.tabViewOnly || this.domain.isGtMasterRecReadOnly() || !this.useAsTestStation || this.relationDataEdited == true;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        if (this.domain.currentSelectedRecord()) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if (this.relationDataEdited && this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            doLogout = false;
                            this.warningMessage = this.lang().SAVE_DATA_WARNING;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            doLogout = false;
                            break;
                        }
                    }
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                    this.domain.wasRecordLockedbyOther = this.domain.lockedByOther;
                    this.checkNotGoingToLockedState(transitionInfo);
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    // TODO: Fix hlog usage - $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.currentSelectedRecord().toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
                        this.notificationService.unsubscribe("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    testStationToggled() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.domain.recordIsEdited();
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    validateSubToolNum(subToolNum, rowIndex, cellElement) {
        if (!this.assetNumberList || this.assetNumberList.length == 0) {
            let params: FindFormAssetNumberRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterTestStationService.findAssetNumberList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.assetNumberList = data.gtMasterList;
                    this.actualValidateSubToolNum(subToolNum, rowIndex, cellElement);
                }
            });
        } else {
            this.actualValidateSubToolNum(subToolNum, rowIndex, cellElement);
        }
    }

    actualValidateSubToolNum(subToolNum, rowIndex, cellElement) {
        let dataGrid = this.testStationListGridComponent().getGridInstance();
        let index = this.assetNumberList.findIndex(row => row.toolNum == subToolNum);
        if (index > -1) {
            this.LocationGridkey = dataGrid.getKeyByRowIndex(rowIndex);
            this.setSubToolNumData(this.assetNumberList[index]);
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_ASSET_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "subToolNum");
            });
        }
    }

    setSubToolNumData(data) {
        this.LocationGridkey.subToolNum = data.toolNum;
        this.LocationGridkey.toolNumDesc = data.toolNumDesc;
        this.LocationGridkey.stockRoom = data.stockRoom;
        this.LocationGridkey.locationCode = data.locationCode;
        this.LocationGridkey.location = data.location;
        this.LocationGridkey.whoModified = this.userData.loginId;
        this.LocationGridkey.dateModified = this.getCurrentDate();
        this.LocationGridkey.businessUnit = data.businessUnit;
        this.LocationGridkey.gtStatusCode = data.gtStatusCode;
        this.LocationGridkey.partNumber = data.partNumber;
        this.LocationGridkey.calDueDate = data.calDueDate;
        this.LocationGridkey.gtype = data.gtype;
        this.dataModified();
    }

    updateUseAsTstStation(value: string): void {
        this.domain.gtMaster.useAsTstStation = value;
        this.domain.refreshDataSource.update(val => val + 1);
        this.testStationToggled();
    }
}// Missing CommonModule export
