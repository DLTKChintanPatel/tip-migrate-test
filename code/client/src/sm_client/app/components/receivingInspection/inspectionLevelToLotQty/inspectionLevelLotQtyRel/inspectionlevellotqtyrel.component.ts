import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { InspectionLevelToLotQtyCommonController } from "../inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "../inspectionLevelToLotQty.domain";
import { InspectionlevellotqtyrelService } from "./inspectionlevellotqtyrel.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { getAllSortOptions, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import DataSource from "devextreme/data/data_source";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { InspToLotQtySaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/inspToLotQtySaveOrUpdateRequestDTO.model";
import { GSampleLettersDTO } from "src/sm_client/app/common/dataservice/dto/gSampleLettersDTO.model";
import { GetInspToLotQtyListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getInspToLotQtyListRequestDTO.model";

@Component({
    selector: 'inspectionlevellotqtyrel',
    templateUrl: './inspectionlevellotqtyrel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class Inspectionlevellotqtyrel extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy, AfterViewInit{
    inspectionLevelLotQtyRelService: InspectionlevellotqtyrelService;
    angularDataService: AngularDataService;
    domain: InspectionLevelToLotQtyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    originalGridData: GSampleLettersDTO[];
    gridCanUpdate: boolean;
    inspectionLevelLotQtyRelListGridConfig: TipGridConfig<GSampleLettersDTO>;
    inspectionLevelLotQtyRelListGridContainer: string;
    inspectionLevelLotQtyRelListGenericName: string;
    isScreenReadOnly: boolean;
    currentSelectedRecord: GSampleLettersDTO;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    currentSelectedRecordOriginalData: GSampleLettersDTO;
    gridHelper: GridHelper;
    useHistory: boolean;
    inspectionLevelRowData: any;
    isFilteredOrSorted: any;
    mapSource: any;

    constructor(inspectionLevelLotQtyRelService: InspectionlevellotqtyrelService, angularDataService: AngularDataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("inspectionlevellotqtyrel", angularDataService, navigationService, inspectionLevelToLotQtyDomain, tipSharedService, router);
        this.inspectionLevelLotQtyRelService = inspectionLevelLotQtyRelService;
        this.angularDataService = angularDataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.inspectionLevelLotQtyRelListGridContainer = 'riinspectionLevelLotQtyRelListGridContainer';
        this.inspectionLevelLotQtyRelListGenericName = 'riinspectionLevelLotQtyRelGenericName';
        this.isScreenReadOnly = false;
        this.originalGridData = [];
        this.domain.inspectionLevelLotQtyRelGridData = [];
        this.gridCanUpdate = !this.domain.isScreenReadOnly;
        this.refreshMapSource();
        this.domain.relationDataEdited = false;
        this.currentSelectedRecord = {};
    }

    ngAfterViewInit(): void {
        let self = this;
        this.gridHelper = new GridHelper(this.angularDataService, this.inspectionLevelLotQtyRelListGridContainer, this.inspectionLevelLotQtyRelListGenericName, this.dataGrid.getGridInstance());
        this.inspectionLevelLotQtyRelListGridConfig = this.getLotQtyRelCurrentGridConfig();
        this.loadLotQtyRelList();
        this.subscribeToEventQueueService(this.domain, 'INSPECTION_LEVEL_RECORD_CHANGED', ()=> {
            self.loadLotQtyRelList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadLotQtyRelList() {
        if (this.domain.currentSelectedRecord && !this.isEmptyObject(this.domain.currentSelectedRecord)) {
            let params: GetInspToLotQtyListRequestDTO = {
                "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
                "businessUnit":    this.userData.businessUnit
            };

            return this.inspectionLevelLotQtyRelService.getInspToLotQtyList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                    this.originalGridData = lodash.cloneDeep(data.sampleLetterList);
                    this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0] || {};
                    this.refreshMapSource();
                    this.dataGrid.getGridInstance().refresh();
                    this.changeSelectedRow();
                }
            });
        }
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    getLotQtyRelCurrentGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.inspectionLevelLotQtyRelListGridContainer);
        gridConfig.columns = self.inspectionLevelLotQtyRelService.getLotQtyRelCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanUpdate,
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);
                let lastSelectedRow = self.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes([0]);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData()[0];
                    if (self.inspectionLevelRowData) {
                        this.currentSelectedRecord = self.inspectionLevelRowData || {};
                        this.currentSelectedRecordOriginalData = lodash.cloneDeep(this.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelLotQtyRelGridData = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelLotQtyRelGridData = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentLotQtyRelIndex = 0;
                                    self.setLotQtyRelRecord(self.domain.inspectionLevelLotQtyRelGridData[self.domain.currentLotQtyRelIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentLotQtyRelIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                    this.currentSelectedRecord = e.data || {};
                    this.currentSelectedRecordOriginalData = lodash.cloneDeep(this.currentSelectedRecord);
                    this.domain.currentLotQtyRelIndex = this.domain.inspectionLevelLotQtyRelGridData.indexOf(e.data);
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                this.currentSelectedRecord = e.data || {};
                this.currentSelectedRecordOriginalData = lodash.cloneDeep(this.currentSelectedRecord);
                this.domain.currentLotQtyRelIndex = this.domain.inspectionLevelLotQtyRelGridData.indexOf(e.data);
            }
            this.changeSelectedRow();
        };
        // gridConfig['onSelectionChanged'] = (e) => {
        //     $log.info('onSelectionChanged', e);
        //     if (!this.currentSelectedRecord) {
        //         this.currentSelectedRecord = e.selectedRowsData[0];
        //     } else if (this.domain.relationDataEdited) {
        //         this.changeSelectedRow();
        //     }
        // }

        gridConfig.onEditingStart = e => {
            if (this.currentSelectedRecord.tipDefault === 'T') {
                e.cancel = true;
            } else if ((JSON.stringify(this.currentSelectedRecord) !== JSON.stringify( e.data)) && this.domain.relationDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data || {};
                this.changeSelectedRow();
                e.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow') {
                if (e.dataField == "codeLetter") {
                    e.editorOptions.onValueChanged = function (args) {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        e.row.data.codeLetter = args.value;
                        self.domain.relationDataEdited = true;
                    };
                    e.editorOptions.maxLength = 1;
                }
                if (e.dataField == "lotSize") {
                    e.editorOptions.onValueChanged = function (args) {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        if(args.value > 9999999999) {
                            return;
                        }
                        e.row.data.lotSize = args.value;
                        self.domain.relationDataEdited = true;
                    };
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    createNew() {
        let newRecord = {
            "codeLetter":       '',
            "lotSize":          0,
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit,
            "tipDefault":       'F',
            "inspectionLevel":  this.domain.currentSelectedRecord.inspectionLevel,
            "gSampleLettersPk": 0
        };
        this.domain.inspectionLevelLotQtyRelGridData.push(newRecord);
        this.originalGridData = lodash.cloneDeep( this.domain.inspectionLevelLotQtyRelGridData);
        this.currentSelectedRecord = newRecord || {};

        this.domain.newRecord = true;
        this.domain.relationDataEdited = true;
        this.refreshMapSource();
       // getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
        this.changeSelectedRow();

    }

    isSameSampleLetters(oldSampleRecord, newSampleRecord) {
        return oldSampleRecord.codeLetter == newSampleRecord.codeLetter
                    && oldSampleRecord.businessUnit == newSampleRecord.businessUnit
                        && oldSampleRecord.inspectionLevel == newSampleRecord.inspectionLevel
                            && oldSampleRecord.gSampleLettersPk != newSampleRecord.gSampleLettersPk;
    }

    duplicateRecordExist() {
        let valueExist = false;
        this.originalGridData.forEach((data) => {
            valueExist = valueExist || this.isSameSampleLetters(data, this.currentSelectedRecord);
        });
        return valueExist;
    }

    saveInspectionLevelToLotQtyRel() {
        let params: InspToLotQtySaveOrUpdateRequestDTO = {
            "sampleLetter":    this.currentSelectedRecord,
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
            "isNew":           this.domain.newRecord,
            "useHistory":      this.useHistory ? this.useHistory : false,
            "businessUnit":    this.userData.businessUnit
        };
        if (this.duplicateRecordExist()) {
            this.warningMessage = this.getVariMessage("DUPLICATE_LOT_EXIST");
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.inspectionLevelLotQtyRelService.inspToLotQtySaveOrUpdate(params).subscribe(data =>{
            if (data.message) {
                if (data.message == 'DUPLICATE_LOT_EXISTS_REACTIVATE') {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ((response) => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.useHistory = true;
                            this.saveInspectionLevelToLotQtyRel();
                        } else {
                            this.useHistory = false;
                        }
                    });
                } else {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.relationDataEdited = false;
                this.domain.newRecord = false;
                this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                this.originalGridData = lodash.cloneDeep(data.sampleLetterList);
                this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0] || {};
                this.refreshMapSource();
                this.dataGrid.getGridInstance().refresh();
                this.changeSelectedRow();
                this.useHistory = false;
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (this.domain.newRecord) {
                        this.domain.inspectionLevelLotQtyRelGridData.splice(this.domain.inspectionLevelLotQtyRelGridData.indexOf(this.currentSelectedRecord), 1);
                        if (this.domain.inspectionLevelLotQtyRelGridData.length) {
                            this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0] || {};
                            this.refreshMapSource();
                            this.dataGrid.getGridInstance().refresh();
                            this.changeSelectedRow();
                        }
                    } else {
                        this.deactivateLotQtyRel();
                    }
                }
            });
    }

    deactivateLotQtyRel() {
        let sampleLetter = lodash.cloneDeep(this.currentSelectedRecord);
        sampleLetter.rStatus = 'I';
        let params = {
            "sampleLetter":    sampleLetter,
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
            "isNew":           false,
            "useHistory":      false,
            "businessUnit":    this.userData.businessUnit,
        };
        this.inspectionLevelLotQtyRelService.inspToLotQtySaveOrUpdate(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.relationDataEdited = false;
                this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                this.originalGridData = lodash.cloneDeep(data.sampleLetterList);
                this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0] || {};
                this.refreshMapSource();
                this.dataGrid.getGridInstance().refresh();
                this.changeSelectedRow();
            }
        });
    }

    rowCancelChanges() {
        //this.domain.inspectionLevelLotQtyRelGridData = lodash.cloneDeep(this.originalGridData);
        this.domain.relationDataEdited = false;
        this.loadLotQtyRelList();
    }

    setLotQtyRelRecord(record) {
        this.currentSelectedRecord = record || {};
        this.currentSelectedRecordOriginalData = lodash.cloneDeep(this.currentSelectedRecord);
    }

    isEmptyObject(obj) {
        return (obj && (Object.keys(obj).length === 0));
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
