'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, effect, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { GtMasterStockRoomLocationService } from "./gtMasterStockRoomLocation.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, getAllSortOptions } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import DataSource from 'devextreme/data/data_source';
import { isNullOrEmptyZeroAsNotNull, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'gt-master-stock-room-location',
    templateUrl: './gtMasterStockRoomLocation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        StockRoomLocFindFormComponent,
        DxTextBoxModule,
        TipAttributeDirectivesModule
    ]
})
export class GtMasterStockRoomLocationComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    assetToStockRoomLocationGridContainer: string;
    assetToStockRoomLocationGridGenericName: string;
    gtAssetToStockRoomLocationGridData: GtAssetToStockRoomDTO[];
    assetToStockRoomLocationGridConfig: TipGridConfig<GtAssetToStockRoomDTO>;
    gridCanEdit: boolean;
    gridSettings: any;
    originalGridData: GtAssetToStockRoomDTO[];
    firstLoad: boolean;
    currentStockLocationSelectedRecord: GtAssetToStockRoomDTO;
    mapSource: DataSource;
    sortOptions: any;
    filter: any;
    currentRecordIndex: number;
    isMultiSelect: boolean;
    stockRoomLocationGridKey: GtAssetToStockRoomDTO;
    isNewRecord: boolean;
    relationDataEdited: boolean;
    isDeleting: boolean;
    deletedRow: GtAssetToStockRoomDTO;
    deletedIndex: number;
    deletedIriginalGridIndex: number;
    stockRoomLocationRecordCopy: GtAssetToStockRoomDTO;
    originalGridIndex: number;
    gtLocationList: GtLocationResponseDTO[];
    assetToStockRoomLocationGridHelper: GridHelper;
    tabViewOnly: boolean;
    private checkboxEditPending: boolean = false;
    private domainWasEditedBeforeCheckboxChange: boolean = false;

    assetToStockRoomLocationGridComponent = viewChild.required<GridComponent>(GridComponent);
    readonly refreshDataSource = signal<number>(0);

    stockRoomLocFindFormRef = viewChild<StockRoomLocFindFormComponent>(StockRoomLocFindFormComponent);
    stockRoomLocFindForm = new LazyLoadedChildHelper<StockRoomLocFindFormComponent>();

    constructor(private gtMasterStockRoomLocationService: GtMasterStockRoomLocationService,
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain,
        router: Router) {
        super("gtMasterStockRoomLocation", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.stockRoomLocFindFormRef();
            if (component) {
                this.stockRoomLocFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.assetToStockRoomLocationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_CONTAINER;
        this.assetToStockRoomLocationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_GENERIC_NAMER;
        this.gtAssetToStockRoomLocationGridData = [];
        this.gridCanEdit = !this.domain.viewOnly();
        this.tabViewOnly = this.domain.viewOnly();
        this.gridSettings = {};
        this.originalGridData = [];

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveGtMaster();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.checkboxEditPending = false;
            this.domainWasEditedBeforeCheckboxChange = false;
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        });
        this.firstLoad = true;
        this.loadData();

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.loadData();
        });
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.assetToStockRoomLocationGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.assetToStockRoomLocationGridContainer, 
            this.assetToStockRoomLocationGridGenericName, this.assetToStockRoomLocationGridComponent().getGridInstance());
        this.assetToStockRoomLocationGridConfig = this.getAssetToStockRoomLocationGridConfig();
    }

    useAssetToStockLocRelCheckBoxClick() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            const originalValue = this.domain.currentSelectedRecord().useAssetStockLocRel;
            const newValue = this.domain.gtMaster.useAssetStockLocRel;
            if (newValue !== originalValue) {
                if (!this.checkboxEditPending) {
                    this.checkboxEditPending = true;
                    this.domainWasEditedBeforeCheckboxChange = this.domain.recordEdited();
                }
                this.domain.recordIsEdited();
                this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
            } else if (this.checkboxEditPending) {
                this.checkboxEditPending = false;
                if (!this.domainWasEditedBeforeCheckboxChange) {
                    this.domain.saveCancel();
                    this.unlockGtMaster(this.domain.gtMaster.toolNum);
                }
            }
        }
    }

    loadData() {
        this.checkboxEditPending = false;
        this.domainWasEditedBeforeCheckboxChange = false;
        this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        this.getAssetToStockRoomLocationRelList();
    }

    initiateGrid() {
        this.currentStockLocationSelectedRecord = null;
        if (!this.originalGridData) {
            this.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.firstLoad = true;
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
        this.gtAssetToStockRoomLocationGridData = (this.mapSource.store() as any)._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
        dataGrid.selectRows([this.currentStockLocationSelectedRecord], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.currentRecordIndex, this.currentStockLocationSelectedRecord);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(this.currentStockLocationSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.gtAssetToStockRoomLocationGridData.length > 0) {
                this.currentRecordIndex = 0;
                this.currentStockLocationSelectedRecord = this.gtAssetToStockRoomLocationGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentStockLocationSelectedRecord = null;
        let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getAssetToStockRoomLocationRelList() {
        if (!this.domain.newRecord() &&
            this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            let params: GtAssetToStockRoomDTO = {
                "toolNum":      this.domain.currentSelectedRecord().toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
            };
            this.gtMasterStockRoomLocationService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.originalGridData = data.assetToStockRoomLocationList;
                        this.initiateGrid();
                        this.recordLockStatusTrigger();
                    }
                    
                });
        } else {
            this.gtAssetToStockRoomLocationGridData = [];
        }
    }

    recordLockStatusTrigger(): void {
        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
        this.checkRecordLockStatus(this.domain.currentSelectedRecord().toolNum).then(data => {
            if (!objectIsEmpty(data)) {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther) {
                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                    this.setScreenViewOnly();
                    if (data.lockedBy != this.userData.loginId) {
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

    saveGtMaster() {
        this.saveGtMasterDataToDb();
    }

    openStockRoomLocationFindForm(index: number, isMultiSelect: boolean) {
        this.stockRoomLocFindForm.loadComponent().then(component => {
            this.isMultiSelect = isMultiSelect;
            if (!isMultiSelect) {
                let datagrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
                this.stockRoomLocationGridKey = datagrid.getKeyByRowIndex(index);
            }
            component.showFindForm(isMultiSelect)
        });
    }

    stockRoomLocFindFormGridClickOK(data: StockRoomLocFindFormEvent) {
        if (this.isMultiSelect) {
            this.isNewRecord = true;
            let validate = this.validateStockRoomRelation(data);
            if (!validate) {
                this.messageDialogBoxService.show(this.getVariMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER"), MESSAGE_DIALOG_BOX.OK);
                this.cancelModification();
            } else {
                let params: GtAssetToStockRoomDTO[] = this.prepareParamsForSave(data);
                this.saveChangesInDb(params);
            }
        } else if (data && data.length > 0) {
            this.populateDataInGrid(data[0]);
            this.dataModified();
        }
    }

    populateDataInGrid(locationRecord: GtLocationResponseDTO) {
        this.stockRoomLocationGridKey.location = locationRecord.location;
        this.stockRoomLocationGridKey.locationDesc = locationRecord.locationDesc;
        this.stockRoomLocationGridKey.primaryGtLocationContact = locationRecord.primaryGtLocationContact;
        this.stockRoomLocationGridKey.secondaryGtLocationContact =  locationRecord.secondaryGtLocationContact;
        this.stockRoomLocationGridKey.alternateGtLocationContact = locationRecord.alternateGtLocationContact;
        this.stockRoomLocationGridKey.revisedBy = locationRecord.revisedBy;
        this.stockRoomLocationGridKey.dateRevised = dateToFrmtDateDetailed(locationRecord.dateRevised);
        this.stockRoomLocationGridKey.gtype = locationRecord.gtype;
        this.stockRoomLocationGridKey.stockRoom = locationRecord.stockRoom;
        this.updateGridRow();
    }

    getAssetToStockRoomLocationGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assetToStockRoomLocationGridContainer);
        gridConfig.columns = this.gtMasterStockRoomLocationService.getStockRoomLocationListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.originalGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    this.gridSettings.selectedRowKeys = [];
                    e.component.state(this.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.currentStockLocationSelectedRecord == null) {
                        this.currentStockLocationSelectedRecord = this.gtAssetToStockRoomLocationGridData[0];
                    }
                    this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(this.currentStockLocationSelectedRecord);
                    if (this.currentRecordIndex >= 0) {
                        this.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.mapSource.filter(this.filter ? this.filter : null);
                    this.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                    this.mapSource.load().then((items) => {
                        this.gtAssetToStockRoomLocationGridData = items;
                        this.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            this.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.currentStockLocationSelectedRecord = e.selectedRowsData[0];
                this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(e.selectedRowsData[0]);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.currentStockLocationSelectedRecord = e.data;
                    this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(e.data);
                }
                let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
                dataGrid.selectRows([this.currentStockLocationSelectedRecord], false);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (!this.gridCanEdit || this.domain.isGtMasterRecReadOnly()) {
                e.component.columnOption("location", "allowEditing", false);
            } else {
                e.component.columnOption("location", "allowEditing", true);
            }
            if (!this.relationDataEdited) {
                this.originalGridIndex = this.originalGridData.findIndex(row => row === e.data);
                this.stockRoomLocationRecordCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (this.relationDataEdited == true && e.data != this.currentStockLocationSelectedRecord) {
                e.cancel = true;
            } else {
                this.currentStockLocationSelectedRecord = e.data;
                let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
                dataGrid.selectRows([this.currentStockLocationSelectedRecord], false);
            }
        };

        gridConfig.stateStoring = this.assetToStockRoomLocationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.assetToStockRoomLocationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addStockRoomLocationRelation()  {
        if (this.domain.recordEdited()) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK);
        } else if (this.domain.gtMaster.useAssetStockLocRel !== "T") {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENABLE_ASSET_TO_STOCK_ROOM_LOCATION_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.isNewRecord = true;
            this.dataModified();
            let params = {
                "isNew":        true,
                "businessUnit": this.userData.businessUnit
            };
            this.originalGridData.push(params);
            this.gtAssetToStockRoomLocationGridData.push(params);
            this.currentStockLocationSelectedRecord = params;
            this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.length - 1;
            this.updateGridRow();
        }
    }

    dataModified() {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.relationDataEdited = true;
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    deleteStockRoomLocationRelWarning() {
        if (this.currentStockLocationSelectedRecord) {
            this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteStockRoomRel()
                }
            });
        }
    }

    deleteStockRoomRel() {
        this.isDeleting = true;
        this.deletedRow = this.currentStockLocationSelectedRecord;
        this.deletedIndex = this.currentRecordIndex;
        this.deletedIriginalGridIndex = this.originalGridData.findIndex(row => row === this.currentStockLocationSelectedRecord);
        this.removeCurrentRowFromGrid();
        this.relationDataEdited = true;
        this.refreshDataSource.update(v => v + 1);
    }

    saveStockRoomLocationRel() {
        let data = [];
        if (this.deletedRow && !isNullOrEmptyZeroAsNotNull(this.deletedIndex) && this.deletedIndex >= 0) {
            data.push(this.deletedRow);
        } else if (this.currentStockLocationSelectedRecord) {
            data.push(this.currentStockLocationSelectedRecord);
        } else {
            return;
        }
        this.saveChangesInDb(data);
    }

    validateStockRoomRelation(relationRecords: GtLocationResponseDTO[]) {
        let alreadyExistLocations = this.originalGridData.map(row => row.location);
        let duplicatedRelations = relationRecords.filter(row => alreadyExistLocations.includes(row.location));
        return duplicatedRelations.length === 0;
    }

    saveChangesInDb(relationRecords: GtAssetToStockRoomDTO[]) {
        let params: GtAssetToStockRoomSaveUpdateDeleteRequestDTO = {
            "gtype":                        this.userData.gtData.gtype,
            "stockRoom":                    this.userData.gtData.stockRoom,
            "toolNum":                      this.domain.currentSelectedRecord().toolNum,
            "businessUnit":                 this.userData.businessUnit,
            "creating":                     this.isNewRecord,
            "deleting":                     this.isDeleting,
            "assetToStockRoomLocationList": relationRecords
        };
        this.gtMasterStockRoomLocationService.saveUpdateDeleteGtRoomLocationRel(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.isMultiSelect) {
                        this.addBatchDataInGrid(relationRecords);
                        this.updateGridRow();
                    }
                    this.cancelModification();
                }
            });
    }

    addBatchDataInGrid(data: GtAssetToStockRoomDTO[]) {
        data.forEach(row => {
            this.gtAssetToStockRoomLocationGridData.push(row);
            this.originalGridData.push(row);
        });
        if (!this.currentRecordIndex) {
            this.currentRecordIndex = 0;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    removeCurrentRowFromGrid() {
        let originalGridIndex = this.originalGridData.findIndex(row => row.location === this.currentStockLocationSelectedRecord.location);
        this.originalGridData.splice(originalGridIndex, 1);
        this.gtAssetToStockRoomLocationGridData.splice(this.currentRecordIndex, 1);
        if (this.gtAssetToStockRoomLocationGridData.length > 0) {
            if (this.currentRecordIndex > 0) {
                this.currentRecordIndex--;
            }
            this.currentStockLocationSelectedRecord = this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex];
            let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
            dataGrid.selectRows([this.currentStockLocationSelectedRecord], false);
        } else {
            this.currentRecordIndex = -1;
            this.currentStockLocationSelectedRecord = null;
        }
    }

    cancelModification() {
        this.relationDataEdited = false;
        this.isNewRecord = false;
        this.isDeleting = false;
        this.deletedRow = null;
        this.deletedIndex = null;
        this.isMultiSelect = false;
        this.unlockGtMaster(this.domain.gtMaster.toolNum);
        this.refreshDataSource.update(v => v + 1);
    }

    rowCancelChanges() {
        if (this.isNewRecord) {
            this.removeCurrentRowFromGrid();
        } else if (this.isDeleting) {
            this.gtAssetToStockRoomLocationGridData.splice(this.deletedIndex, 0, this.deletedRow);
            this.originalGridData.splice(this.deletedIriginalGridIndex, 0, this.deletedRow);
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.deletedIndex]);
        } else {
            this.currentStockLocationSelectedRecord = this.stockRoomLocationRecordCopy;
            this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex] = this.currentStockLocationSelectedRecord;
            this.originalGridData[this.originalGridIndex] = this.currentStockLocationSelectedRecord;
            this.updateGridRow();
        }
        this.cancelModification();
    }

    prevRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1 && this.currentRecordIndex < this.gtAssetToStockRoomLocationGridData.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1) {
            this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.length - 1;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    setRecord(record: GtAssetToStockRoomDTO) {
        this.currentStockLocationSelectedRecord = record;
        this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(this.currentStockLocationSelectedRecord);
        this.updateGridRow();
    }

    allowPrev() {
        return !!(!this.relationDataEdited && this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable() && this.currentRecordIndex > 0);
    }

    allowNext() {
        return !!(!this.relationDataEdited && this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable() && this.currentRecordIndex < (this.gtAssetToStockRoomLocationGridData.length - 1));
    }

    validateStockRoomLocation(location: string, rowIndex: number, cellElement: HTMLElement) {
        if (!this.gtLocationList || this.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "gtype":        this.userData.gtData.gtype,
                "status":       "A",
                "stockRoom":    this.userData.gtData.stockRoom,
            };
            this.gtMasterStockRoomLocationService.listStockRoomLocation(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtLocationList = data.gtLocationList;
                    this.actualValidateStockRoomLocation(location, rowIndex, cellElement);
                }
            });
        } else {
            this.actualValidateStockRoomLocation(location, rowIndex, cellElement);
        }
    }

    actualValidateStockRoomLocation(location: string, rowIndex: number, cellElement: HTMLElement) {
        let dataGrid = this.assetToStockRoomLocationGridComponent().getGridInstance();
        let index = this.gtLocationList.findIndex(row => row.location === location);
        if (index > -1) {
            this.stockRoomLocationGridKey = dataGrid.getKeyByRowIndex(rowIndex);
            this.populateDataInGrid(this.gtLocationList[index]);
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "location");
            });
        }
    }

    isGtMasterDisabled() {
        return this.domain.newRecord() || !this.domain.currentSelectedRecord() || this.domain.viewOnly() || this.domain.isGtMasterRecReadOnly();
    }

    onLocationValueChanged(event: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        let cellElement: HTMLElement = GridComponent.getCellElement(options);
        this.validateStockRoomLocation(event.value, options.rowIndex, cellElement);
    }

    prepareParamsForSave(dataList: GtLocationResponseDTO[]): GtAssetToStockRoomDTO[] {
        let params: GtAssetToStockRoomDTO[] = [];
        dataList.forEach(item => {
            let param: GtAssetToStockRoomDTO = {
                "gtLocationPk": item.gtLocationPk,
                "location": item.location,
                "locationDesc": item.locationDesc,
                "stockRoom": item.stockRoom,
                "gtype": item.gtype,
                "businessUnit": item.businessUnit,
                "rstatus": item.rstatus,
                "primaryGtLocationContact": item.primaryGtLocationContact,
                "secondaryGtLocationContact": item.secondaryGtLocationContact,
                "alternateGtLocationContact": item.alternateGtLocationContact
            }
            params.push(param);
        })
        return params;
    }

    setScreenViewOnly(): void {
        this.tabViewOnly = true;
        this.gridCanEdit = false;
    }

    updateUseAssetStockLocRel(value: string): void {
        this.domain.gtMaster.useAssetStockLocRel = value;
        this.domain.refreshDataSource.update(val => val + 1);
        this.useAssetToStockLocRelCheckBoxClick();
    }
 }// Missing CommonModule export
