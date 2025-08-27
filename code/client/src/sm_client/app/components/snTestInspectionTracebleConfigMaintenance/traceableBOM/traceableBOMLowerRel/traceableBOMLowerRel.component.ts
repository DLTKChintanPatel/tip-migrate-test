import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TraceableBOMCommonController } from "../traceableBOM.controller";
import { TraceableBOMDomain } from "../traceableBOM.domain";
import { TraceableBOMService } from "../traceableBOM.service";
import { TraceableBOMLowerRelService } from "./traceableBOMLowerRel.service";
// TODO: Fix hlog import - import $log from "hlog";
import DataSource from "devextreme/data/data_source";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { getAllSortOptions, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'traceableBOM-lower-rel',
    templateUrl: './traceableBOMLowerRel.html',
    standalone: true,
    imports: [
        CommonModule,
        TipPartNumberFindFormComponent,        TipAttachmentBarComponent,        DxHtmlEditorModule,        GridComponent,        FormsModule
    ],    
})
export class TraceableBOMLowerRelComponent extends TraceableBOMCommonController implements OnInit, AfterViewInit, OnDestroy {

    traceableBOMLowerRelService: TraceableBOMLowerRelService;
    domain: TraceableBOMDomain;
    gridContainer: string;
    gridGenericName: string;
    isFilteredOrSorted: boolean;
    firstLoad: boolean = true;
    sortOptions: any;
    filter: any;
    gridConfig: TipGridConfig<SnBomLower>;
    mapSource: DataSource;
    commentsAttachSettings: TipAttachmentSettings;
    orgSelectRowStatus: SnBomLower;
    traceableOnly: any;
    gridHelper: GridHelper;
    rowIndex: number;
    partFindDataField: string;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild("lltemplateAttachment") lowerRelAttachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild("llCommentsMemoContainer") llHistoryMemoEditorComponent: DxHtmlEditorComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    constructor(traceableBOMLowerRelService: TraceableBOMLowerRelService, domain: TraceableBOMDomain, tipSharedService: TipSharedService, traceableBOMService: TraceableBOMService ) {
        super("traceableBOMLowerRel", traceableBOMService, domain, tipSharedService);

        this.traceableBOMLowerRelService = traceableBOMLowerRelService;
        this.domain = domain;
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_LOWER_REL_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_LOWER_REL_GRID_GENERIC_NAME;
        this.domain.lowerRelSaveDeleteEnabled = true;
        this.isFilteredOrSorted = false;
        this.domain.lowerRelDataEdited = false;

        this.loadMapSource();
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.setState(false, false, true);

        this.subscribeToEventQueueService(this.domain, 'TRACEABLE_BOM_LOWER_CHANGED', () => {
            this.isFilteredOrSorted = true;
            this.firstLoad = true;
            this.loadMapSource();
            this.initAttachmentBars();
        })
        
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getTraceableBOMLowerRelGridConfig();
        this.setEditorAndAttachment();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditorAndAttachment() {
        this.getEditorConfig();
        this.initAttachmentBars();
    }

    loadMapSource() {
        this.domain.currentSelectedLowerRecord = {};
        this.domain.currentSelectedLowerRecord.memoText = "";
        this.mapSource = new DataSource({
            "store":    this.domain.traceableBOMLowerRelGridData ? this.domain.traceableBOMLowerRelGridData.slice() : [],
            "paginate": false
        });
        
        this.domain.traceableBOMLowerGridResults = lodash.cloneDeep(this.domain.traceableBOMLowerRelGridData);

        this.sortOptions = null;
        this.filter = null;
    }

    setRecord(record: SnBomLower) {
        this.domain.currentSelectedLowerRecord = record;
        this.changeSelectedRow();
    }

    firstRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1) {
            this.domain.currentRecordLowerIndex = 0;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    prevRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1 && this.domain.currentRecordLowerIndex > 0) {
            this.domain.currentRecordLowerIndex--;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    nextRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1 && this.domain.currentRecordLowerIndex < this.domain.traceableBOMLowerGridResults.length - 1) {
            this.domain.currentRecordLowerIndex++;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    lastRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1) {
            this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.length - 1;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    getTraceableBOMLowerRelGridConfig( ) {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.traceableBOMLowerRelService.getTraceableBOMLowerRelGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 6
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);

            if (this.firstLoad) {
                this.firstLoad = false;
                if (!lodash.isEqual(this.domain.lowerLevelGridSettings, {})) {
                    this.domain.lowerLevelGridSettings.selectedRowKeys = [];
                    e.component.state(this.domain.lowerLevelGridSettings);
                }
                let selectedKeys = e.component.getSelectedRowKeys();
                if (selectedKeys.length == 0 && this.domain.traceableBOMLowerGridResults.length > 0 
                    && (!this.domain.currentSelectedLowerRecord || !this.domain.currentSelectedLowerRecord.snBomLowerPk)) {
                    this.domain.currentSelectedLowerRecord = this.domain.traceableBOMLowerGridResults[0];
                }
                this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.findIndex(data => data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk);
                if (this.domain.currentRecordLowerIndex >= 0) {
                    this.changeSelectedRow();
                }
            } else if (lodash.size(this.domain.traceableBOMLowerGridResults) > 0) {
                let index = this.domain.traceableBOMLowerGridResults.findIndex((data) => data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk);
                if (index < 0) {
                    this.setSelectedRowAndIndexInLowerGrid(0);
                } else {
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0) {
                        this.setSelectedRowAndIndexInLowerGrid(index);
                    }
                }
            }

            let newFilter = e.component.getCombinedFilter();
            let newSortOptions = getAllSortOptions(e.component);
            let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);

            this.domain.traceableBOMLowerGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

            if (isFilterOrSortChanged) {
                this.filter = newFilter;
                this.sortOptions = newSortOptions;
                this.mapSource.filter(this.filter ? this.filter : null);
                this.mapSource.sort(this.sortOptions ? this.sortOptions : null);

                if (this.filter || this.sortOptions) {
                    this.mapSource.load().then((items) => {
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                        this.domain.traceableBOMLowerGridResults = items;
                        this.setRecordAfterSortOrFilterChanged();
                    });
                } else {
                    this.setRecordAfterSortOrFilterChanged();
                }
            }
            this.domain.lowerLevelGridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.domain.lowerRelSaveDeleteEnabled && e.selectedRowsData[0]) {
                e.component.selectRowsByIndexes([this.domain.currentRecordLowerIndex]);
                this.domain.currentSelectedLowerRecord = e.selectedRowsData[0];
                this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.findIndex(data =>    data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk );
                this.orgSelectRowStatus = lodash.cloneDeep(e.selectedRowsData[0]);
                this.updateCommentAndAttachment();
            } else if (!objectIsEmpty(this.domain.currentSelectedLowerRecord)) {
                e.component.selectRowsByIndexes([this.domain.currentRecordLowerIndex]);
                this.updateCommentAndAttachment();
            }
        };
        gridConfig.onCellClick = (e) => {
            this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.findIndex(data =>   data.snBomLowerPk === e.data.snBomLowerPk );
            e.component.selectRowsByIndexes([this.domain.currentRecordLowerIndex]);
        };
        gridConfig.onRowUpdating = (e) => {
            this.domain.lowerRelSaveDeleteEnabled = false;
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.selectRowsByIndexes([this.domain.currentRecordLowerIndex]);
        }
        gridConfig.onEditingStart = (e) => {
            if (this.traceableOnly) {
                e.cancel = true;
            } else if (!this.domain.lowerRelSaveDeleteEnabled 
                && e.data != this.domain.currentSelectedLowerRecord 
                && !(this.domain.currentSelectedLowerRecord 
                    && e.data.llsn 
                    && this.domain.currentSelectedLowerRecord.llsn 
                    && e.data.llsn == this.domain.currentSelectedLowerRecord.llsn)) {
                        e.cancel = true;
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring()
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    setSelectedRowAndIndexInLowerGrid(index: number) {
        if (this.domain.traceableBOMLowerGridResults.length > 0 && index >= 0) {
            this.domain.currentSelectedLowerRecord = this.domain.traceableBOMLowerGridResults[index];
            this.domain.currentRecordLowerIndex = index;
        } else {
            this.domain.currentSelectedLowerRecord = {};
            this.domain.currentRecordLowerIndex = -1;
        }
        this.changeSelectedRow();
    }

    updateCommentAndAttachment() {
        this.initAttachmentBars();
        this.updateAttachmentGroup();
        this.commentsAttachSettings.isViewOnly = this.lowerCommentsDisabled();
        this.loadLlMemoText();
    }

    onPartNumValueChanged(e: ValueChangedEvent, options: any) {
        let columnName = options.column.name;
        this.domain.currentSelectedLowerRecord[columnName] = lodash.upperCase(e.value);
        this.domain.lowerRelSaveDeleteEnabled = false;
        if (columnName === 'llPartNumber') { 
            this.getParNumber(e.value, options.data);
        }
    }

    getParNumber(partNum?: string, rowData?: any) {

        if (partNum.length) {    
        let params = {
            "partNumber":   partNum,
            "businessUnit": this.userData.businessUnit
         };

        this.traceableBOMLowerRelService.getPartData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            } else {
                if (data.itemMaster) {
                    this.populatePartNumberFields(rowData, data.itemMaster);
                }
            }
            this.changeSelectedRow();
          });
        } else {
            this.changeSelectedRow();
        }
    }

    lookupMethod(rowIndex: number, name: string) {
        let proceed = true;
        let current = this.domain.traceableBOMLowerGridResults[rowIndex];
        if (!this.domain.lowerRelSaveDeleteEnabled) {
            if ((current != this.domain.currentSelectedLowerRecord) &&
                    !(this.domain.currentSelectedLowerRecord && current && current.llsn &&
                        this.domain.currentSelectedLowerRecord.llsn && current.llsn == this.domain.currentSelectedLowerRecord.llsn)) {
                proceed = false;
            }
        }
        if (proceed) {
            this.rowIndex = rowIndex;
            this.partFindDataField = name;
            this.partNumberFindForm.loadComponent().then((element) => {
                element.showFindForm();
            });
        }

    }

    partNumberFindFormGridClickOK([ row ]) {
        if (row) {
                if (this.partFindDataField === 'llPartNumber') {
                    this.populatePartNumberFields(this.domain.currentSelectedLowerRecord, row);
                } else if (this.partFindDataField === 'phantomNextAssembly') {
                    this.domain.currentSelectedLowerRecord.phantomNextAssembly = row.partNumber;
                }
                this.domain.lowerRelSaveDeleteEnabled = false;
                this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes( [this.domain.currentRecordLowerIndex] );
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordLowerIndex, this.domain.currentSelectedLowerRecord);
        this.updateCommentAndAttachment();
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.findIndex(data => data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk);
        if (this.domain.currentRecordLowerIndex == -1) {
            if (this.domain.traceableBOMLowerGridResults.length > 0) {
                this.domain.currentRecordLowerIndex = 0;
                this.domain.currentSelectedLowerRecord = this.domain.traceableBOMLowerGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentRecordLowerIndex = -1;
        this.domain.currentSelectedLowerRecord = {};
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.lowerCommentsDisabled(),
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.lowerAttachmentBarComponents = [ this.lowerRelAttachmentBarComponent ];
        this.domain.lowerRelAttachmentBarComponent = this.lowerRelAttachmentBarComponent;
    }

    newRecord() {
        if (this.domain && this.domain.traceableBOMLowerRelGridData && this.isUpperLevelPartNumberActive()) {
            const newRecord = {
                "snBomLowerPk":               this.placeholderLowerPk--,
                "llUlsn":                     this.domain.currentSelectedRecord.ulsn,
                "llPartNumber":               '',
                "llOrder":                    1,
                "llQuantity":                 1,
                "llComponentReleaseDate":     null,
                "llComponentRelease":         'T',
                "llComponentLnNumber":        0,
                "businessUnit":               this.userData.businessUnit,
                "traceByInventoryItemNumber": 'F'
            };
            this.domain.traceableBOMLowerRelGridData.push(newRecord); 
            this.domain.traceableBOMLowerGridResults.push(newRecord);
            this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.length - 1;
            this.domain.lowerRelSaveDeleteEnabled = false;
            this.domain.currentSelectedLowerRecord = newRecord;
            this.dataGrid.getGridInstance().refresh();
            this.changeSelectedRow();
        }
    }

    isUpperLevelPartNumberActive(): boolean {
        if(this.domain.currentSelectedRecord.itemMasterRStatus == 'A') {
            return true;
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('UPPER_LEVEL_PART_NUMBER_IS_NOT_ACTIVE'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
    }

    deleteRecord() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    TipAttachmentBarComponent.cancelAttachmentBars(this.domain.lowerAttachmentBarComponents).then(() => {
                        this.domain.traceableBOMLowerRelGridData.splice(this.domain.traceableBOMLowerRelGridData.findIndex(data => data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk),
                            1);
                        this.loadMapSource();
                        this.domain.lowerRelDataEdited = true;
                        this.domain.lowerRelSaveDeleteEnabled = true;
                    });
                }
            });
    }

    completeModification() {
        this.dataGrid.getGridInstance().saveEditData().then(() => {
            
            this.domain.dispatchEvent('SAVE_SN_TRACEABLE_BOM_RECORD');
            this.saveCurrentChange(false);
        });
    }

    cancelModification() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.lowerAttachmentBarComponents).then(() => {
            this.domain.traceableBOMLowerRelGridData.splice(0, this.domain.traceableBOMLowerRelGridData.length, ...lodash.cloneDeep(this.domain.traceableBOMLowerRelOriginalGridData));
            this.domain.lowerRelDataEdited = false;
            this.domain.lowerRelSaveDeleteEnabled = true;
            this.isFilteredOrSorted = true;
            this.loadMapSource();
            this.dataGrid.getGridInstance();
            this.updateAttachmentGroup();
        });
    }

    saveCurrentChange(enable = true) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.lowerAttachmentBarComponents).then(() => {
            if (this.domain.currentSelectedLowerRecord) {
                if (this.validateCureStepOrderAndSubSingle(this.domain.currentSelectedLowerRecord)) {
                    this.orgSelectRowStatus = lodash.cloneDeep(this.domain.currentSelectedLowerRecord);
                    this.domain.lowerRelDataEdited = enable;
                    this.domain.lowerRelSaveDeleteEnabled = true;
                }
            } else {
                this.domain.lowerRelSaveDeleteEnabled = true;
            }
        });
    }

    validateCureStepOrderAndSubSingle (lower: SnBomLower) {
        if ( (this.isNullOrEmpty(lower.cureStepOrder) && !this.isNullOrEmpty(lower.cureSubStepOrder)) ||
            (this.isNullOrEmpty(lower.cureSubStepOrder) && !this.isNullOrEmpty(lower.cureStepOrder)) ) {
            let message = this.getVariMessage("BOTH_CURE_STEP_AND_CURE_SUB_STEP_NEED_TO_BE_POPULATED");
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let grid = this.dataGrid.getGridInstance();
                let rowIndex = grid.getRowIndexByKey(lower);
                if (rowIndex != -1 && this.isNullOrEmpty(lower.cureStepOrder)) {
                    grid.focus(grid.getCellElement(rowIndex, 'cureStepOrder'));
                    grid.editCell(rowIndex, "cureStepOrder");
                } else if (rowIndex != -1 && this.isNullOrEmpty(lower.cureSubStepOrder)) {
                    grid.focus(grid.getCellElement(rowIndex, 'cureSubStepOrder'));
                    grid.editCell(rowIndex, "cureSubStepOrder");
                }
            });
            return false;
        } else {
            return true;
        }
    }

    cancelCurrentChange() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.lowerAttachmentBarComponents).then(() => {
            if (this.domain.currentSelectedLowerRecord && this.domain.currentSelectedLowerRecord.snBomLowerPk < 0) {
                this.domain.traceableBOMLowerRelGridData.splice(this.domain.traceableBOMLowerRelGridData.findIndex(data => data.snBomLowerPk === this.domain.currentSelectedLowerRecord.snBomLowerPk),
                    1);
                this.domain.traceableBOMLowerGridResults.splice( this.domain.currentRecordLowerIndex, 1 );
            } else {
                let copiedRow = lodash.cloneDeep(this.orgSelectRowStatus);
                this.domain.traceableBOMLowerRelGridData[this.domain.traceableBOMLowerRelGridData.findIndex(item => item.llsn == this.domain.currentSelectedLowerRecord.llsn)] = copiedRow;
                this.domain.currentSelectedLowerRecord = copiedRow;
            }
            this.domain.lowerRelSaveDeleteEnabled = true;
            this.loadMapSource();
            this.dataGrid.getGridInstance().refresh();
            this.updateAttachmentGroup();
        });
    }

    filterTraceable() {
        if (!this.traceableOnly && this.domain && this.domain.traceableBOMLowerRelGridData) {
            const filteredItems = this.domain.traceableBOMLowerRelGridData.filter(itemData => {
                const traceFields = [
                    'traceBySerialNumber',
                    'traceByLotCode',
                    'traceByDateCode',
                    'traceByReceiverNumber',
                    'traceByHeatCode',
                    'traceByTraceCode',
                    'traceByWorkOrder',
                    'traceByUid',
                    'traceByShelfLife',
                    'traceByInventoryItemNumber'
                ];

                for (let traceField of traceFields) {
                    if (itemData[traceField] === 'T') {
                        return true;
                    }
                }

                return false;
            });
            this.domain.unfilteredLowerRecords = lodash.cloneDeep(this.domain.traceableBOMLowerRelGridData);
            this.domain.traceableBOMLowerRelGridData = filteredItems;
        } else {
            this.domain.traceableBOMLowerRelGridData = this.domain.unfilteredLowerRecords;
        }
        this.loadMapSource();
    }

    commentAttachmentSaveEvent(attachmentGrp: number) {
        if (this.domain.currentSelectedLowerRecord) {
            this.domain.currentSelectedLowerRecord.attachmentGrp = attachmentGrp;
            this.domain.lowerRelSaveDeleteEnabled = false;
        }
    }

    updateMemoText() {
        this.domain.currentSelectedLowerRecord.memoTextEdited = true;
        this.domain.lowerRelSaveDeleteEnabled = false;
    }

    loadLlMemoText() {
        if (this.domain.currentSelectedLowerRecord && !this.domain.currentSelectedLowerRecord.memoTextEdited) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedLowerRecord ? this.domain.currentSelectedLowerRecord.llCustMtsn : 0,
                "businessUnit": this.domain.currentSelectedLowerRecord.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableBOMService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.domain.currentSelectedLowerRecord.memoText = data.memoHtml;
                        } else {
                            this.domain.currentSelectedLowerRecord.memoText = "";
                        }
                        this.domain.currentSelectedLowerRecord.memoTextEdited = false;
                    });
            } else {
                this.domain.currentSelectedLowerRecord.memoText = '';
                this.domain.currentSelectedLowerRecord.memoTextEdited = false;
            }
        }
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateMemoText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };

        setHtmlConfigToComponent(this.llHistoryMemoEditorComponent, editorConfig);

    }

    populatePartNumberFields (target: SnBomLower, row: any) {
        const partFieldMap = {
            "llPartNumber":               row.partNumber,
            "llPnRev":                    row.partRevision,
            "partDesc":                   row.partDesc,
            "externallyManged":           row.externallyManged,
            "partCriticalityCode":        row.partCriticalityCode,
            "traceBySerialNumber":        row.traceBySerialNumber,
            "traceByDateCode":            row.traceByDateCode,
            "traceByHeatCode":            row.traceByHeatCode,
            "traceByLotCode":             row.traceByLotCode,
            "traceByReceiverNumber":      row.traceByReceiverNumber,
            "traceByShelfLife":           row.traceByShelfLife,
            "traceByTraceCode":           row.traceByTraceCode,
            "traceByUid":                 row.traceByUid,
            "traceByWorkOrder":           row.traceByWorkOrder,
            "timeControlledItem":         row.timeControlledItem,
            "lifeCycleDuration":          row.lifeCycleDuration,
            "softwareRequired":           row.softwareRequired,
            "softwareType":               row.softwareType,
            "itemType":                   row.itemType,
            "partPlanner":                row.partPlanner,
            "traceByInventoryItemNumber": row.traceByInventoryItemNumber,
            "origBusinessUnit":           row.businessUnit
        };
        Object.assign(target, partFieldMap);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) || !this.domain.lowerRelSaveDeleteEnabled) {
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

    lowerCommentsDisabled() {
        return this.domain.isScreenReadOnly || objectIsEmpty(this.domain.currentSelectedLowerRecord) || this.domain.currentSelectedLowerRecord.businessUnit != this.userData.businessUnit;
    }

    updateAttachmentGroup() {
        if (this.commentsAttachSettings && this.domain.currentSelectedLowerRecord) {
            this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedLowerRecord.attachmentGrp;
        } else if (this.commentsAttachSettings) {
            this.commentsAttachSettings.attachmentGrp = 0;
        }
    }

}// Missing CommonModule export
