import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExportLicensePartNumberRelService } from './exportLicensePartNumberRel.service';
import * as lodash from 'lodash';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseDomain } from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { TcBOMUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model';
import { SnBomLowerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snBomLowerRequestDTO.model';
import { SnBOMResponse } from 'src/sm_client/app/common/dataservice/dto/snBOMResponse.model';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/acExportLicenseDetailDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { ValueChangedEvent } from 'devextreme/ui/html_editor';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
    selector: 'export-license-part-number-rel',
    templateUrl: './exportLicensePartNumberRel.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        DxTextBoxModule,
        GridComponent,
        PartNumberFindFormComponent
    ]
})
export class ExportLicensePartNumberRel extends ExportLicenseCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: ExportLicenseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    multiSelectPartNumberFindForm: boolean;
    partNumberRelationListGridConfig: TipGridConfig<AcExportLicenseDetailDTO>;
    lowerPartNumberRelationListGridConfig: TipGridConfig<AcExportLicenseDetailDTO>;
    bomPartRevListGridConfig: TipGridConfig<AcExportLicenseDetailDTO>;
    partNumberRelationListGridHelper: GridHelper;
    selectedRelation: AcExportLicenseDetailDTO;
    selectedRelationLower: AcExportLicenseDetailDTO;
    selectedRelationCopy: AcExportLicenseDetailDTO;
    partNumberRelationList: AcExportLicenseDetailDTO[];
    lowerPartNumberRelationList: AcExportLicenseDetailDTO[];
    BOMPartRevRowSelectedData: SnBomUpper;
    snBOMUpperList: SnBomUpper[];
    originalFactoryToDefectRelGridData: AcExportLicenseDetailDTO[];
    oldRecord: AcExportLicenseDetailDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    partNumberGridkey: AcExportLicenseDetailDTO;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild('partNumberUpperGrid') dataGrid: GridComponent;
    @ViewChild('partNumberLowerGrid') dataGridLower: GridComponent;
    @ViewChild('bomPartRevGrid') dataGridBom: GridComponent;
    partNumberRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    partNumberRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    lowerPartNumberRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    lowerPartNumberRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    bomPartRevListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    bomPartRevListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    lowerPartNumberRelationListGridHelper: GridHelper;
    bomPartRevListGridHelper: GridHelper;
    isFromLower: boolean;
    bomPartRevGridConfig: TipGridConfig<SnBomUpper>;
    newLowerPartList: SnBOMResponse[];
    curretntlyWorkedOnUpperPartRow: AcExportLicenseDetailDTO;
    orignalGridData: AcExportLicenseDetailDTO[];
    lowerOrignalGridData: AcExportLicenseDetailDTO[];
    newlyAddedPnArray: AcExportLicenseDetailDTO[];
    mutliplePnCurrentRec: AcExportLicenseDetailDTO;
    disableDeleteButtonLower: boolean;

    constructor(private exportLicensePartNumberRelService: ExportLicensePartNumberRelService, exportLicensePartNumberRelDomain: ExportLicenseDomain, 
        tipSharedService: TipSharedService, router: Router) {
        super("exportLicensePartNumberRel", exportLicensePartNumberRelDomain, tipSharedService, exportLicensePartNumberRelService, router);

        this.domain = exportLicensePartNumberRelDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.multiSelectPartNumberFindForm = false;
        this.partNumberRelationList = [];
        this.originalFactoryToDefectRelGridData = [];
        this.oldRecord = {};

        this.partNumberRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_PART_NUMBER_REL_LIST_GRID_CONTAINER;
        this.partNumberRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_PART_NUMBER_REL_LIST_GRID_GENERIC_NAME;
        this.lowerPartNumberRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LOWER_PART_NUMBER_REL_LIST_GRID_CONTAINER;
        this.lowerPartNumberRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LOWER_PART_NUMBER_REL_LIST_GRID_GENERIC_NAME;
        this.bomPartRevListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_BOM_PART_REV_LIST_GRID_CONTAINER;
        this.bomPartRevListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_BOM_PART_REV_LIST_GRID_GENERIC_NAME;
        this.partNumberRelationList = [];
        this.partNumberRelationListGridConfig = null;
        this.BOMPartRevRowSelectedData = {};
        this.initData();
    }

    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            this.loadAllGridData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            this.loadAllGridData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.partNumberRelationListGridHelper = new GridHelper(this.angularDataService, this.partNumberRelationListGridContainer, 
                this.partNumberRelationListGenericName, this.dataGrid.getGridInstance());
        this.lowerPartNumberRelationListGridHelper = new GridHelper(this.angularDataService, this.lowerPartNumberRelationListGridContainer, 
                this.lowerPartNumberRelationListGenericName, this.dataGridLower.getGridInstance());
        this.bomPartRevListGridHelper = new GridHelper(this.angularDataService, this.bomPartRevListGridContainer, 
                this.bomPartRevListGenericName, this.dataGridBom.getGridInstance());
        this.loadGridConfig();
        this.loadAllGridData();
    }

    loadAllGridData() {
        this.loadExportLicenseData().then(resolved => {
            if (resolved) {
                this.refreshExportLicensePartNumberRelGrid();
            }
        });
    }

    initData() {
        this.selectedRelationIndex = 0;
        this.disableDeleteButton = false;
        this.multiSelectPartNumberFindForm = false;
        this.isFromLower = false;
        this.mutliplePnCurrentRec = {};
    }

    loadGridConfig () {
        this.partNumberRelationListGridConfig = this.getListGridConfigs();
        this.lowerPartNumberRelationListGridConfig = this.getLowerListGridConfigs();
        this.bomPartRevListGridConfig = this.getBomPartRevisionGrid();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.partNumberRelationListGridContainer);
        gridConfig.columns = this.exportLicensePartNumberRelService.getUpperPartNumberListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        gridConfig.height = 500;
        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.partNumberRelationList || this.partNumberRelationList.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = e.component.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.recordEdited) {
                    this.selectedRelation = e.data;
                }
                if (this.relationNewRecord && this.selectedRelation.acExportLicenseDetailPk != 0) {
                    let newRecord = this.partNumberRelationList.filter(record => record.acExportLicenseDetailPk == 0);
                    if (newRecord.length == 1) {
                        this.selectedRelation = newRecord[0];
                    }
                }
                e.component.selectRows(e.key, false);

                if ((this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.recordEdited) {
                this.selectedRelation = e.data;
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.domain.recordEdited && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                // this.oldRecord.gfctryDfctRelPk = e.data.gfctryDfctRelPk;
                this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.partNumberRelationList);
            }
        };

        gridConfig.onRowInserting = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            this.setParamOnError();
            if (e.data.partNumber || e.data.partNumber === "" && e.data.partNumber !== "") {
                e.data.partNumber = lodash.toUpper(e.data.partNumber);
            }
            if (this.checkIfSameRecordExist(e.data.partNumber)) {
                let warningMessage = this.getVariMessage(this.lang().PART_NUMBER_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", e.data.partNumber);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                } else {
                    this.multiSelectPartNumberFindForm = false;
                }
                e.cancel = true;
            }
        }

        gridConfig.stateStoring = this.partNumberRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.partNumberRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getLowerListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.lowerPartNumberRelationListGridContainer);
        gridConfig.columns = this.exportLicensePartNumberRelService.getLowerPartNumberListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        gridConfig.height = 500;
        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelationLower;
            if (!this.lowerPartNumberRelationList || this.lowerPartNumberRelationList.length == 0) {
                this.selectedRelationLower = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationLower = e.component.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                e.component.selectRows([this.selectedRelationLower], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.recordEdited) {
                    this.selectedRelationLower = e.data;
                }
                if (this.relationNewRecord && this.selectedRelationLower.acExportLicenseDetailPk != 0) {
                    let newRecord = this.lowerPartNumberRelationList.filter(record => record.acExportLicenseDetailPk == 0);
                    if (newRecord.length == 1) {
                        this.selectedRelationLower = newRecord[0];
                    }
                }
                e.component.selectRows([e.key], false);

                if ((this.selectedRelationLower.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButtonLower = true;
                } else {
                    this.disableDeleteButtonLower = false;
                }
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.recordEdited) {
                this.selectedRelationLower = e.data;
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.domain.recordEdited && e.data != this.selectedRelationLower) {
                e.cancel = true;
            } else {
                this.selectedRelationLower = e.data;
                this.dataGridLower.getGridInstance().selectRows([this.selectedRelationLower], false);
                this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.lowerPartNumberRelationList);
            }
        };

        gridConfig.onRowInserting = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            this.setParamOnError();
            if (e.data.partNumber || e.data.partNumber === "" && e.data.partNumber !== "") {
                e.data.partNumber = lodash.toUpper(e.data.partNumber);
            }
            if (this.checkIfSameRecordExist(e.data.partNumber)) {
                let warningMessage = this.getVariMessage(this.lang().PART_NUMBER_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", e.data.partNumber);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                } else {
                    this.multiSelectPartNumberFindForm = false;
                }
            } else {
                e.cancel = true;
            }
        }
        gridConfig.stateStoring = this.lowerPartNumberRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.lowerPartNumberRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getBomPartRevisionGrid (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.bomPartRevListGridContainer);
        gridConfig.columns = this.exportLicensePartNumberRelService.getBomPartRevListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
            }
        };
        return gridConfig;
    }

    addNewPartNum(isFromLower: boolean) {
        this.openPartNumberFindForm(null, isFromLower, true, false);
    }

    deletePartNumberRelation(isFromLower?: boolean) {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    if (isFromLower) {
                        this.deleteLowerRow();
                    } else {
                        this.deleteRelation()
                    }
                }
            });
    }

    deleteLowerRow ( ) {
        let dataGrid = this.dataGridLower.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].partNumber) {
                let index = this.getDomainRelationRecordIndexByGivenField("partNumber", rows[0].partNumber, "P");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.getLowerPartExportRelData();
            this.selectedRelationLower = null;
            dataGrid.clearSelection();
            dataGrid.option('dataSource', this.lowerPartNumberRelationList);
            dataGrid.refresh();
            this.domain.setRecordEdited(true);
        }
    }

    deleteRelation() {
        let dataGrid = this.dataGrid.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].partNumber) {
                let index = this.getDomainRelationRecordIndexByGivenField("partNumber", rows[0].partNumber, "U");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.refreshExportLicensePartNumberRelGrid();
            this.selectedRelation = null;
            dataGrid.clearSelection();
            dataGrid.option('dataSource', this.partNumberRelationList);
            dataGrid.refresh();
            this.domain.setRecordEdited(true);
        }
    }

    checkIfSameRecordExist(newPartNumber: string) {
        let exists = false;
        let checkList = this.isFromLower ? this.lowerPartNumberRelationList : this.partNumberRelationList;
        for (let j = 0; j < checkList.length; j++) {
            exists = checkList[j].partNumber == newPartNumber;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    updateRelationList(recordsToSave: PartNumberFindFormEvent, updateLower?: boolean) {
        let duplicateList = [];
        this.newlyAddedPnArray = [];
        this.isFromLower = updateLower ? true : false;
        let dataList = updateLower ? this.lowerPartNumberRelationList : this.partNumberRelationList; 
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].partNumber) {
                let row: AcExportLicenseDetailDTO = {
                    "acExportLicenseDetailPk": 0,
                    "detailElsn":              0,
                    "elsn":                    this.domain.currentSelectedRecord.elsn,
                    "revision":                0,
                    "recordType":              updateLower ? "P" : "U",
                    "partType":                "A",
                    "loginid":                 "",
                    "permission":              "T",
                    "partNumber":              recordsToSave[i].partNumber,
                    "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                    "dateModified":            null,
                    "whoModified":             this.userData.loginId,
                };
                if (!this.checkIfSameRecordExist(recordsToSave[i].partNumber)) {
                    dataList.push(row);
                    this.newlyAddedPnArray.push(row);
                } else {
                    duplicateList.push(row.partNumber);
                }
            }
        }
        if (duplicateList.length > 0) {
            let warningMessage = this.getVariMessage(this.lang().PART_NUMBER_RECORD_EXPORT_REL_EXIST);
            warningMessage = warningMessage.replace("%1%", duplicateList.join());
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.relationNewRecord) {
                this.setParamOnError();
            } else {
                this.multiSelectPartNumberFindForm = false;
            }
        }
        if (updateLower) {
            this.updateDomainRelationRecordsForLower();
        } else {
            this.updateDomainRelationRecords();
        }
    }

    setParamOnError() {
        this.domain.setRecordEdited(true);
        this.relationNewRecord = true;
    }

    checkForUpperPartRevForEachPn() {
        if (!lodash.isEmpty(this.mutliplePnCurrentRec)) {
            this.newlyAddedPnArray.splice(this.newlyAddedPnArray.indexOf(this.mutliplePnCurrentRec), 1);
        }
        for (let i = 0;i < this.newlyAddedPnArray.length;i++) {
            this.mutliplePnCurrentRec = this.newlyAddedPnArray[i];
            this.curretntlyWorkedOnUpperPartRow = this.partNumberRelationList.find(rec => rec.partNumber == this.mutliplePnCurrentRec.partNumber);
            this.getUpperLevelPartRevListInfo(this.newlyAddedPnArray[i], true);
            return;
        }
        this.mutliplePnCurrentRec = {};
        this.multiSelectPartNumberFindForm = false;
    }

    getUpperLevelPartRevListInfo(partNumberRecord: AcExportLicenseDetailDTO | GItemMaster, isFromMultiple: boolean) {
        let params: TcBOMUpperRequestDTO = {
            "workOrder":    "N/A",
            "businessUnit": partNumberRecord.businessUnit,
            "partNumber":   partNumberRecord.partNumber
        };
        this.exportLicensePartNumberRelService.getTraceableBOMUpper( params ).subscribe ( ( data ) => {
            // TODO: Fix hlog usage - $log.info( "getTraceableBOMUpper: ", data );
            if ( data.message ) {
                let warningMessage = this.getVariMessage( data.message );
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.snBOMUpperList.length > 0 ) {
                    this.snBOMUpperList = data.snBOMUpperList;
                    showModal('#bomPartRevisionModal');
                    this.bomPartRevGridConfig = this.getBomPartRevisionGrid();
                } else {
                    if (isFromMultiple && this.newlyAddedPnArray.length > 0) {
                        this.checkForUpperPartRevForEachPn();
                    }
                }
            }
        } );
    }

    updateDomainRelationRecords() {
        if (this.domain.exportLicenseRelations) {
            let alreadyAdded = new Map<string, boolean>();
            for (let i = 0;i < this.partNumberRelationList.length;i++) {
                if (this.partNumberRelationList[i].acExportLicenseDetailPk == 0 && this.partNumberRelationList[i].partNumber && !alreadyAdded.get(this.partNumberRelationList[i].partNumber)) {
                    if (!this.domain.exportLicenseRelations.includes(this.partNumberRelationList[i])) {
                        this.domain.exportLicenseRelations.push(this.partNumberRelationList[i]);
                    }
                    alreadyAdded.set(this.partNumberRelationList[i].partNumber, true);
                } else if (this.partNumberRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.partNumberRelationList[i].acExportLicenseDetailPk, "U")] = this.partNumberRelationList[i];
                }
            }
        }
    }

    updateDomainRelationRecordsForLower() {
        if (this.domain.exportLicenseRelations) {
            for (let i = 0;i < this.lowerPartNumberRelationList.length;i++) {
                if (this.lowerPartNumberRelationList[i].acExportLicenseDetailPk == 0 && this.lowerPartNumberRelationList[i].partNumber) {
                    if (!this.domain.exportLicenseRelations.includes(this.lowerPartNumberRelationList[i])) {
                        this.domain.exportLicenseRelations.push(this.lowerPartNumberRelationList[i]);
                    }
                } else if (this.lowerPartNumberRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.lowerPartNumberRelationList[i].acExportLicenseDetailPk, "P")] = this.lowerPartNumberRelationList[i];
                }
            }
        }
    }
    
    onPartNumberValueChanged(e: ValueChangedEvent) {
        this.domain.setRecordEdited(true);
    }

    openPartNumberFindForm(index?: number, isFromLower?: boolean, isNew?: boolean, multi?: boolean) {
        this.relationNewRecord = isNew ? true : false;
        this.multiSelectPartNumberFindForm = multi ? true : false;
        this.isFromLower = isFromLower;
        if (index != null && index != undefined) {
            if (this.isFromLower) {
                this.partNumberGridkey = this.dataGridLower.getGridInstance().getKeyByRowIndex(index);
            } else {
                this.partNumberGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            }
            if ((this.isFromLower && this.partNumberGridkey.acExportLicenseDetailPk != this.selectedRelationLower.acExportLicenseDetailPk) ||
                (!this.isFromLower && this.partNumberGridkey.acExportLicenseDetailPk != this.selectedRelation.acExportLicenseDetailPk)) {
                return;
            }
            this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.partNumberRelationList);
            this.oldRecord = this.partNumberGridkey;
            this.multiSelectPartNumberFindForm = false;
        }
        this.partNumberFindFormComponent.showFindForm(this.multiSelectPartNumberFindForm);
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (this.multiSelectPartNumberFindForm || this.relationNewRecord) {
            this.updateRelationList(rows, this.isFromLower);
            this.getUpperLevelPartRevListInfo(rows[0], false);
            this.domain.setRecordEdited(true);
        } else {
            if (!this.checkIfSameRecordExist(rows[0].partNumber)) {
                this.partNumberGridkey.partNumber = rows[0].partNumber;
                this.domain.setRecordEdited(true);
                if (this.isFromLower) {
                    this.updateDomainRelationRecordsForLower();
                } else {
                    this.updateDomainRelationRecords();
                    this.getUpperLevelPartRevListInfo(rows[0], false);
                }
            } else {
                let warningMessage = this.getVariMessage(this.lang().PART_NUMBER_RECORD_EXPORT_REL_EXIST);
                warningMessage = warningMessage.replace("%1%", rows[0].partNumber);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }
    
    cancelPartRevSelectOrLowerLevelAdd() {
        this.curretntlyWorkedOnUpperPartRow.partType = "D";
        if (this.multiSelectPartNumberFindForm) {
            this.checkForUpperPartRevForEachPn();
        }
    }

    getAllLowerLevelPartList() {
        if (this.BOMPartRevRowSelectedData && this.BOMPartRevRowSelectedData.ulPartNumber) {
            let params: SnBomLowerRequestDTO = {
                "businessUnit": this.BOMPartRevRowSelectedData.businessUnit,
                "ulPartNumber": this.BOMPartRevRowSelectedData.ulPartNumber,
                "ulsn":         this.BOMPartRevRowSelectedData.ulsn,
                "ulRev":        this.BOMPartRevRowSelectedData.ulRev
            };
            this.exportLicensePartNumberRelService.getAllLowerLevelPartList( params ).subscribe ( ( data ) => {
                // TODO: Fix hlog usage - $log.info( "getTraceableBOMUpper: ", data );
                if ( data.message ) {
                    // this.pnElRelWarningClickOk = null;
                    let warningMessage = this.getVariMessage( data.message );
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.snLowerBomList.length > 0 ) {
                        this.newLowerPartList = data.snLowerBomList;
                        let lowerPnAddMessage = this.lang().ADD_LOWER_LEVEL_IDENTURE_BOM;
                        this.messageDialogBoxService.show(lowerPnAddMessage, MESSAGE_DIALOG_BOX.YESNOCANCEL).then (res => {
                            if (res == MESSAGE_DIALOG_BOX.YES) {
                                this.addLowerPn();
                            } else {
                                this.cancelPartRevSelectOrLowerLevelAdd();
                            }
                        });
                    } else {
                        this.curretntlyWorkedOnUpperPartRow.partType = "D";
                        if (this.multiSelectPartNumberFindForm) {
                            this.checkForUpperPartRevForEachPn();
                        }
                    }
                }
            } );
        }
    }

    addLowerPn() {
        this.convertToLowerLevelGridObject(this.newLowerPartList);
    }

    convertToLowerLevelGridObject(lowerPartList: SnBOMResponse[]) {
        if (lowerPartList) {
            let singleLowerPartList = [];
            for (let item of lowerPartList) {
                let found = false;
                for (let item1 of singleLowerPartList) {
                    if (item.partNumber == item1.partNumber) {
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    singleLowerPartList.push(item);
                }
            }
            this.updateRelationList(singleLowerPartList, true);
        }
    }

    getLowerPartExportRelData() {
        this.lowerPartNumberRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getLowerPartRecordsFromDomain) : [];
        this.lowerOrignalGridData = [];
        this.lowerOrignalGridData = lodash.cloneDeep(this.lowerPartNumberRelationList);
    }

    refreshExportLicensePartNumberRelGrid() {
        this.partNumberRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getUpperPartRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = lodash.cloneDeep(this.partNumberRelationList);
        if (this.partNumberRelationList && this.partNumberRelationList.length > 0) {
            this.selectedRelation = this.partNumberRelationList[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.getLowerPartExportRelData();
    }

    disabledCreateRelation() {
        return this.domain.isViewOnly() || this.domain.readOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
            !(this.domain.currentSelectedRecord.acExportLicensePk > 0)
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.domain.isViewOnly() || this.domain.readOnly
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disabledDeleteRelationLower() {
        return !this.domain.currentSelectedRecord || this.domain.isViewOnly() || this.domain.readOnly
            || this.disableDeleteButtonLower || (this.selectedRelationLower && this.userData.businessUnit != this.selectedRelationLower.businessUnit);
    }
}
