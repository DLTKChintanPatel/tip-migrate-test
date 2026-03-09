'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, effect, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GtMasterCommonController } from '../gtMasterCommon.controller';
import { GtMasterStandardToolNumberRelationService } from './gtMasterStandardToolNumberRelation.service';
import { GtMasterDomain } from '../gtMaster.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtMasterService } from '../gtMaster.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtStdUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStdUsedRequestDTO.model';
import { GtStdUsedRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtStdUsedRequestListDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { GtStdUsedResponeDTO } from 'src/sm_client/app/common/dataservice/dto/gtStdUsedResponeDTO.model';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

export interface GtStdUsedResponeDTOExtendedType extends GtStdUsedResponeDTO {
    totalNumUses?: any;
    dateModified?: string;
    gtMasterPk?: number;
    isToolNumberUpdated?: boolean;
    isNew?: boolean;
}

@Component({
    selector: 'gt-master-standard-tool-number-relation',
    templateUrl: './gtMasterStandardToolNumberRelation.html',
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
export class GtMasterStandardToolNumberRelationComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridStandardListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tabViewOnly: boolean;
    gridStandardListConfig: TipGridConfig<GtStdUsedResponeDTO>;
    gridCanEdit: boolean;
    oldRecord: GtStdUsedResponeDTOExtendedType;
    useAsStandardToolNum: boolean;
    relationDataEdited: boolean;
    multiSelectProgramFindForm: boolean;
    goingToStateWithoutSaving: string;
    LocationGridkey: GtStdUsedResponeDTOExtendedType;
    currentRecordIndex: number;
    disableDeleteButton: boolean;
    gridStandardListGridHelper: GridHelper;
    relationNewRecord: boolean;
    standardToolNumListGridData: GtStdUsedResponeDTO[];
    gridDataCopyBeforeInserting: GtStdUsedResponeDTO[];
    stnCurrentSelectedRecord: GtStdUsedResponeDTOExtendedType;
    stnCurrentSelectedRecordCopy: GtStdUsedResponeDTOExtendedType;
    warningForAssetStandard: String;
    duplicateWarningMessage: String;

    gridStandardListGridComponent = viewChild.required<GridComponent>(GridComponent);

    assetNumberFindFormRef = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();

    constructor(private gtMasterStandardToolNumberRelationService: GtMasterStandardToolNumberRelationService, public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain,
        router: Router) {
        super("gtMasterStandardToolNumberRelation", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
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

        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsStandardToolNumber232");
        this.gridStandardListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_STANDARD_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_STANDARD_GENERIC_NAME;

        this.gridDataCopyBeforeInserting = [];
        this.gridCanEdit = !this.tabViewOnly;
        this.oldRecord = {};

        this.standardToolNumListGridData = [];
        if (this.domain.currentSelectedRecord()) {
            this.getStandardToolNumberData();
        } else {
            this.useAsStandardToolNum = false;
            this.relationDataEdited = false;
        }

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveGtMasterDataToDb();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getStandardToolNumberData();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getStandardToolNumberData();
        });

        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.getStandardToolNumberData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridStandardListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridStandardListContainer, this.gridListGenericName, this.gridStandardListGridComponent().getGridInstance());
        this.gridStandardListConfig = this.getListGridConfigs();
    }

    dataModified() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.relationDataEdited = true;
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    getStandardToolNumberData() {
        let params: GtStdUsedRequestDTO = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterStandardToolNumberRelationService.getgtMasterStnToolRelation(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.GtMasterStnRelationData = data.gtStdUsedResponeList;
                    this.standardToolNumListGridData = this.domain.GtMasterStnRelationData;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.standardToolNumListGridData);
                    this.currentRecordIndex = 0;
                    this.stnCurrentSelectedRecord = (this.standardToolNumListGridData && this.standardToolNumListGridData.length > 0) ? this.standardToolNumListGridData[0] : {};
                    this.useAsStandardToolNum = true;
                    this.relationDataEdited = false;
                    if (!this.domain.viewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.currentSelectedRecord().toolNum).then(data => {
                            if (objectIsEmpty(data)) {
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
                    if (this.domain.gtMaster && this.domain.currentSelectedRecord().toolNum) {
                        if (this.notificationService) {
                            this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                        }
                    }
                }
            });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridStandardListContainer);
        gridConfig.columns = this.gtMasterStandardToolNumberRelationService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = this.gridStandardListGridComponent().getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            if (this.standardToolNumListGridData && this.standardToolNumListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.stnCurrentSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    this.stnCurrentSelectedRecord = (this.standardToolNumListGridData && this.standardToolNumListGridData.length > 0) ? this.standardToolNumListGridData[0] : {};
                } else {
                    dataGrid.selectRows([this.stnCurrentSelectedRecord], false);
                    e.component.selectRowsByIndexes([this.standardToolNumListGridData.indexOf(this.stnCurrentSelectedRecord)]);
                    this.currentRecordIndex = this.standardToolNumListGridData.indexOf(this.stnCurrentSelectedRecord);
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.standardToolNumListGridData.indexOf(this.stnCurrentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.selectedRowsData[0]);
            this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.standardToolNumListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.stnCurrentSelectedRecord = e.data;
                    this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.data);
                }
                let dataGrid = this.gridStandardListGridComponent().getGridInstance();
                dataGrid.selectRows([this.stnCurrentSelectedRecord], false);
                if ((this.stnCurrentSelectedRecord.businessUnit != this.userData.businessUnit)) {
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
                    this.stnCurrentSelectedRecord = e.data;
                    this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.data);
                }
                let dataGrid = this.gridStandardListGridComponent().getGridInstance();
                dataGrid.selectRows([this.stnCurrentSelectedRecord], false);
            }

            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("stdToolNum", "allowEditing", false);
                e.component.columnOption("appliesToPm", "allowEditing", false);
                e.component.columnOption("appliesToCalibration", "allowEditing", false);

            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("stdToolNum", "allowEditing", true);
                e.component.columnOption("appliesToPm", "allowEditing", true);
                e.component.columnOption("appliesToCalibration", "allowEditing", true);
                //e.component.columnOption("locationCode", "allowEditing", true);
            }
            if (this.relationDataEdited == false) {
                this.stnCurrentSelectedRecordCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // BUG 2065707: Ensure dataModified() is called for any cell edit
            if (e.row && e.row.rowType == 'data') {
                let originalOnValueChanged = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = (args) => {
                    // Call original handler if it exists (for stdToolNum template)
                    if (originalOnValueChanged) {
                        originalOnValueChanged.call(this, args);
                    }
                    this.dataModified();
                };

                if (e.dataField == "appliesToCalibration") {
                    e.row.data.appliesToCalibration = e.value;
                }
                if (e.dataField == "appliesToPm") {
                    e.row.data.appliesToPm = e.value;
                }
            }
        };

        gridConfig.stateStoring = this.gridStandardListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridStandardListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    onStdToolNumValueChanged(e: ValueChangedEvent,  options: ColumnEditCellTemplateData): void {
        options.setValue(e.value);
        this.dataModified();
        options.data.isToolNumberUpdated = true;
    }

    addStandardToolNum() {
        //this.testStationDataEdited = true;
        this.relationNewRecord = true;
        this.dataModified();
        let params = {
            "isNew":        true,
            "businessUnit": this.userData.businessUnit
        };
        this.standardToolNumListGridData.push(params);
        this.stnCurrentSelectedRecord = params;
    }

    saveStandardToolNum() {
        let dataGrid = this.gridStandardListGridComponent().getGridInstance();
        dataGrid.saveEditData().then(() =>{
            let data = [];
            let param = {
                "gtMasterPk":           0,
                "gtStdUsedPk":           this.stnCurrentSelectedRecord.gtStdUsedPk,
                "stdToolNum":           this.stnCurrentSelectedRecord.stdToolNum ? this.stnCurrentSelectedRecord.stdToolNum.toUpperCase() : null,
                "businessUnit":         this.stnCurrentSelectedRecord.businessUnit,
                "isNew":                this.stnCurrentSelectedRecord.isNew ? this.stnCurrentSelectedRecord.isNew : false,
                "appliesToCalibration": this.stnCurrentSelectedRecord.appliesToCalibration,
                "appliesToPm":          this.stnCurrentSelectedRecord.appliesToPm,
                "isToolNumberUpdated":  this.stnCurrentSelectedRecord.isToolNumberUpdated ? true : false
            };
            data.push(param);
            if (!this.multiSelectProgramFindForm) {
                this.saveUpdateStandardToolNum(data);
            }
        });
    }

    saveUpdateStandardToolNum(data) {
        let params: GtStdUsedRequestListDTO = {
            "gtStdUsedRequestList": [],
            "toolNum":              this.domain.currentSelectedRecord().toolNum,
            "businessUnit":         this.userData.businessUnit
        };

        this.warningForAssetStandard = null;
        this.duplicateWarningMessage = null;

        for (let i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].stdToolNum = lodash.cloneDeep(data[i].toolNum);
                data[i].isNew = true;
            }
            if (data[i].stdToolNum || data[i].toolNum) {
                if (data[i].stdToolNum == params.toolNum) {
                    this.warningMessage = this.lang().SAME_STANDARD_TOOL_NUM_WARN;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    continue;
                }

                let exists = false;
                for (let j = 0; j < this.standardToolNumListGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectProgramFindForm && data[i].isToolNumberUpdated && this.gridDataCopyBeforeInserting[j] && this.gridDataCopyBeforeInserting[j].stdToolNum && (this.gridDataCopyBeforeInserting[j].stdToolNum == data[i].stdToolNum)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.standardToolNumListGridData[j].stdToolNum == data[i].stdToolNum) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    if (data[i].calStandard != 'T' && this.multiSelectProgramFindForm) {
                        this.warningForAssetStandard = this.getVariMessage('ENTER_STANDARD_ASSET_NUMBER');
                        continue;
                    }

                    let gtStandardToolRequest: GtStdUsedRequestDTO = {
                        // "gtMasterPk":           data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "gtStdUsedPk":          data[i].gtStdUsedPk,
                        "toolNumDesc":          data[i].toolNumDesc,
                        "stockRoom":            data[i].stockRoom,
                        "locationCode":         data[i].locationCode,
                        "stdToolNum":           data[i].stdToolNum,
                        "whoModified":          this.userData.loginId,
                        "businessUnit":         data[i].businessUnit,
                        "appliesToCalibration": data[i].appliesToCalibration ? (data[i].appliesToCalibration == "T" ? "T" : "F") : "F",
                        "appliesToPm":          data[i].appliesToPm ? (data[i].appliesToPm == "T" ? "T" : "F") : "F",
                        "isNew":                data[i].isNew ? data[i].isNew : false,
                        "isDeleted":            false
                    };
                    params.gtStdUsedRequestList.push(gtStandardToolRequest);
                    // params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.duplicateWarningMessage = this.getVariMessage('DUPLICATE_STANDARD_TOOL_NUM_WARN');
                }
            } else {
                let exists = true;
                this.warningMessage = this.lang().ENTER_VALID_STANDARD_TOOL_NUMBER;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }

        if (!isNullOrEmpty(this.duplicateWarningMessage)||!isNullOrEmpty(this.warningForAssetStandard)) {
            let warningMessage = isNullOrEmpty(this.duplicateWarningMessage) ? this.warningForAssetStandard : this.duplicateWarningMessage;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (!isNullOrEmpty(this.duplicateWarningMessage) && !isNullOrEmpty(this.warningForAssetStandard)) {
                    this.tipSharedService.messageDialogBoxService.show(this.warningForAssetStandard, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }

        if (params.gtStdUsedRequestList.length > 0) {
            this.gtMasterStandardToolNumberRelationService.saveAndUpdareGtStdUsed(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.GtMasterStnRelationData = data.gtStdUsedResponeList;
                    this.standardToolNumListGridData = this.domain.GtMasterStnRelationData ? this.domain.GtMasterStnRelationData : [];
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[0] ? this.standardToolNumListGridData[0] : {};
                    this.gridStandardListGridComponent().getGridInstance().refresh();
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.standardToolNumListGridData);
                }
            });
        }
    }

    rowCancelChanges() {
        this.currentRecordIndex = this.standardToolNumListGridData.indexOf(this.stnCurrentSelectedRecord);
        if (this.relationNewRecord == true) {
            this.standardToolNumListGridData.splice(this.currentRecordIndex, 1);
            if (this.standardToolNumListGridData.length > 0) {
                if (this.currentRecordIndex == 0) {
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                } else {
                    this.currentRecordIndex--;
                    this.stnCurrentSelectedRecord = this.standardToolNumListGridData[this.currentRecordIndex];
                }
                let dataGrid = this.gridStandardListGridComponent().getGridInstance();
                dataGrid.selectRows([this.stnCurrentSelectedRecord], false);
            }
        } else {
            this.stnCurrentSelectedRecord = this.stnCurrentSelectedRecordCopy;
            this.standardToolNumListGridData[this.currentRecordIndex] = this.stnCurrentSelectedRecordCopy;
        }

        //this.testStationDataEdited = false;
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
        }
    }

    deleteStandardToolNumData() {
        if (this.stnCurrentSelectedRecord && this.stnCurrentSelectedRecord.businessUnit) {
            this.warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
        }
    }

    deleteTestStation() {
        let params: GtStdUsedRequestListDTO = {
            "gtStdUsedRequestList": [],
            "toolNum":              this.domain.currentSelectedRecord().toolNum,
            "businessUnit":         this.userData.businessUnit
        };
        let gtStandardToolRequest = {
            "gtMasterPk":   this.stnCurrentSelectedRecord.gtMasterPk,
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "stdToolNum":   this.stnCurrentSelectedRecord.stdToolNum,
            "businessUnit": this.stnCurrentSelectedRecord.businessUnit,
            "isDeleted":    true
        };
        params.gtStdUsedRequestList.push(gtStandardToolRequest);
        this.gtMasterStandardToolNumberRelationService.saveAndUpdareGtStdUsed(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.GtMasterStnRelationData = data.gtStdUsedResponeList;
                this.standardToolNumListGridData = this.domain.GtMasterStnRelationData ? this.domain.GtMasterStnRelationData : [];
                this.stnCurrentSelectedRecord = this.standardToolNumListGridData[0] ? this.standardToolNumListGridData[0] : {};
                this.gridStandardListGridComponent().getGridInstance().refresh();
            }
        });
    }

    modelClickYes() {
        this.deleteTestStation();
    }

    openGridAssetNumberFindForm(index) {
        if (this.gridCanEdit) {
            this.multiSelectProgramFindForm = false;
            let datagrid = this.gridStandardListGridComponent().getGridInstance();
            this.LocationGridkey = datagrid.getKeyByRowIndex(index);
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.standardToolNumListGridData);
            this.oldRecord = this.LocationGridkey;
            this.multiSelectProgramFindForm = false;
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                // BUG 2065707 FIX: Select the row that the ellipsis was clicked for
                // This ensures that when the user updates the asset number via the find form,
                // the save operation will save the correct row's data
                this.stnCurrentSelectedRecord = this.standardToolNumListGridData[index];
                this.currentRecordIndex = index;
                datagrid.selectRows([this.stnCurrentSelectedRecord], false);

                let gtData = {
                    "gtype":     this.userData.gtData.gtype,
                    "stockRoom": this.userData.gtData.stockRoom,
                    "readOnly":  true,
                    "screenName":    "gtMasterStandardToolNumberRelation",
                    "currentToolNum":     this.domain.currentSelectedRecord().toolNum
                };

                datagrid.byKey(key).then(data => {
                    setTimeout(() => {
                        this.assetNumberFindForm.loadComponent().then(component => {
                            component.showFindForm(this.multiSelectProgramFindForm, gtData);
                        });
                    }, 0);
                });
            }
        }
    }

    openAssetNumberFindForm() {
        this.multiSelectProgramFindForm = true;
        let gtData = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true,
            "screenName":    "gtMasterStandardToolNumberRelation",
            "currentToolNum":     this.domain.currentSelectedRecord().toolNum
        };
        setTimeout(() => {
            this.assetNumberFindForm.loadComponent().then(component => {
                component.showFindForm(this.multiSelectProgramFindForm, gtData);
            });
        }, 0);
    }

    assetNumberFindFormGridClickOK(data) {
        if (data && data.selectedRows.length > 0) {
            let selectedRows = data.selectedRows;
            if (this.multiSelectProgramFindForm) {
                this.saveUpdateStandardToolNum(selectedRows);
            } else {
                if (selectedRows[0].toolNum) {
                    let exists = false;
                    for (let j = 0; j < this.standardToolNumListGridData.length; j++) {
                        if (this.standardToolNumListGridData[j].stdToolNum == selectedRows[0].toolNum) {
                            exists = true;
                            break;
                        }
                    }
                    if (exists) {
                        this.warningMessage = this.lang().DUPLICATE_STANDARD_TOOL_NUM_EXIST;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.LocationGridkey.stdToolNum = selectedRows[0].toolNum;
                        this.LocationGridkey.toolNumDesc = selectedRows[0].toolNumDesc;
                        this.LocationGridkey.gtype = selectedRows[0].gtype;
                        this.LocationGridkey.stockRoom = selectedRows[0].stockRoom;
                        this.LocationGridkey.location = selectedRows[0].location;
                        this.LocationGridkey.toolNum = this.domain.currentSelectedRecord().toolNum;
                        this.LocationGridkey.calDueDate = selectedRows[0].calDueDate;
                        this.LocationGridkey.gtStatusCode = selectedRows[0].gtStatusCode;
                        this.LocationGridkey.manufacturerSn = selectedRows[0].manufacturerSn;
                        this.LocationGridkey.partNumber = selectedRows[0].partNumber;
                        this.LocationGridkey.whoModified = this.userData.loginId;
                        this.LocationGridkey.locationCode = selectedRows[0].locationCode;
                        this.LocationGridkey.locationCmnts = selectedRows[0].locationCmnts;
                        this.LocationGridkey.modelNum = selectedRows[0].modelNum;
                        this.LocationGridkey.rangeNum = selectedRows[0].rangeNum;
                        this.LocationGridkey.category = selectedRows[0].category;
                        this.LocationGridkey.totalNumUses = selectedRows[0].totalNumUses;
                        this.LocationGridkey.calUses = selectedRows[0].calUses;
                        this.LocationGridkey.calIntOrExt = selectedRows[0].calIntOrExt;
                        this.LocationGridkey.custodian = selectedRows[0].custodian;
                        this.LocationGridkey.owningOrganization = selectedRows[0].owningOrganization;
                        this.LocationGridkey.owningDepartment = selectedRows[0].owningDepartment;
                        this.LocationGridkey.owningContract = selectedRows[0].owningContract;
                        this.LocationGridkey.dateModified = this.getCurrentDate();
                        this.LocationGridkey.businessUnit = selectedRows[0].businessUnit;
                        this.LocationGridkey.isToolNumberUpdated = true;
                        this.dataModified();
                    }
                }
            }
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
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
                    $log.info("goingtostate=", transitionInfo.goingToState);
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
                    $log.info("unloadHandler");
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

    updateStdAssetToolNum() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.domain.recordIsEdited();
            this.gridCanEdit = !this.tabViewOnly;
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    isSaveAndCancelButtonDisabled(): boolean {
        return this.relationDataEdited || this.tabViewOnly || this.domain.isGtMasterRecReadOnly() || !this.useAsStandardToolNum;
    }

    isAddAndDeleteButtonDisabled(): boolean {
        return this.tabViewOnly || !this.relationDataEdited || !this.relationDataEdited;
    }

    updateCalStandard(value: string): void {
        this.domain.gtMaster.calStandard = value;
        this.domain.refreshDataSource.update(val => val + 1);
        this.updateStdAssetToolNum();
    }
}
