'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { NcTypeSetupDispCodeRelationService } from './ncTypeSetupDispCodeRelation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from 'src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NcTypDisCdRel } from 'src/sm_client/app/common/dataservice/domain/ncTypDisCdRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DispositionCodeFindFormComponent, DispositionCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { FindFormDispositionCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDispositionCodeRequestDTO.model';
import { isNullOrUndefinedOrOnlySpaces } from 'src/sm_client/app/utils/objectUtils';
import { CreateUpdateDeleteNcTypeToDispCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createUpdateDeleteNcTypeToDispCodeRequestDTO.model';

@Component({
    selector: 'nc-type-setup-disp-code-relation',
    templateUrl: './ncTypeSetupDispCodeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DispositionCodeFindFormComponent
    ],    
})
export class NcTypeSetupDispCodeRelation extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<NcTypDisCdRel, NcTypeSetupDomain, NcTypeSetupDispCodeRelationService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupDispCodeRelationService;
    selectedRelationIndex: number;
    selectedRelation: NcTypDisCdRel;
    selectedRelationOriginalData: NcTypDisCdRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: NcTypDisCdRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<NcTypDisCdRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("ncTypeSetupDispCodeRelationGrid") dataGrid: GridComponent;
    @ViewChild(DispositionCodeFindFormComponent) dispositionCodeFindFormComponent: DispositionCodeFindFormComponent;

    constructor(relationService: NcTypeSetupDispCodeRelationService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupDispCodeRelation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = ncTypeSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DISP_CODE_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DISP_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.getDispCodeList().then(() => {
            this.loadGridData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.isNcTypeModuleViewOnly()) {
            this.relationIsScreenReadOnly = true;
        } else {
            if (this.domain.getCurrentSelectedRecord()) {
                this.relationIsScreenReadOnly = false;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        }
    }

    getDispCodeList(): Promise<void> {
        return new Promise((resolve) => {
            if (listNullOrEmpty(this.domain.disCodeList)) {
                let params: FindFormDispositionCodeRequestDTO = {
                    "disCode":      "",
                    "disLongDesc":  "",
                    "businessUnit": this.userData.businessUnit
                };
                this.relationService.findDispositionCodeList(params).subscribe(data =>{
                    if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.disCodeList = data.dispositionCodeList ?? [];
                    }
                    resolve();
                });
            } else {
                resolve();
            }
        });
    }

    loadGridData() {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().typeCode) {
            let params = {
                "typeCode": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncTypeToDispCodeList != null) {
                        this.gridData = data.ncTypeToDispCodeList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<NcTypDisCdRel,
            NcTypeSetupDomain, NcTypeSetupDispCodeRelationService>(this, gridColumns, this.domain);
        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;
        
        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("disCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("disCode", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'disCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.maxLength = 3;
                    e.row.data.disCode = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.dispositionCodeFindFormComponent.showFindForm(true);
    }

    dispositionCodeFindFormMultipleGridClickOK(selectedRowData: DispositionCodeFindFormEvent) {
        if (selectedRowData && selectedRowData.length > 0) {
            let duplicateFound = false;
            let rowsToAdd = [];

            for (let i = 0;i < selectedRowData.length;i++) {
                let disCode = selectedRowData[i].disCode;
                let isDuplicate = false;

                // Check if this disposition code already exists in the grid
                for (let j = 0; j < this.gridData.length; j++) {
                    if (this.gridData[j].disCode == disCode && this.gridData[j].isDelete != "T") {
                        isDuplicate = true;
                        duplicateFound = true;
                        break;
                    }
                }

                // Only add if not a duplicate
                if (!isDuplicate) {
                    let row = {
                        "ncTypDisCdRelPk":  0,
                        "ncType":           this.domain.ncType.typeCode,
                        "disCode":          disCode,
                        "origBusinessUnit": selectedRowData[i].businessUnit,
                        "businessUnit":     this.domain.ncType.businessUnit,
                        "isNew":            "T",
                        "isEdited":         "F",
                        "isDelete":         "F"
                    };
                    rowsToAdd.push(row);
                }
            }

            // Show duplicate warning if any duplicates were found
            if (duplicateFound) {
                let warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }

            // Add non-duplicate rows to grid
            if (rowsToAdd.length > 0) {
                for (let i = 0; i < rowsToAdd.length; i++) {
                    this.gridData.push(rowsToAdd[i]);
                }
                this.selectedRelationIndex = this.gridData.length - 1;
                this.dataGrid.getGridInstance().selectRowsByIndexes([this.selectedRelationIndex]);
                this.domain.relationDataEdited = true;
                this.saveRelationChanges();
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "ncTypeCcCdRelPk":  0,
            "ncType":           this.domain.ncType.typeCode,
            "defectCode":       "",
            "origBusinessUnit": "",
            "businessUnit":     this.domain.ncType.businessUnit,
            "isNew":            "T",
            "isEdited":         "F",
            "isDelete":         "F"
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        if (!this.isSaveInvalid()) {
            let params: CreateUpdateDeleteNcTypeToDispCodeRequestDTO = {
                "ncTypeToDispCodeRelationList": this.gridData,
                "businessUnit":                 this.domain.ncType.businessUnit,
            };
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadGridData();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        }
    }

    isSaveInvalid() {
        let error = false;
        for (let i = 0;i < this.gridData.length;i++) {
            if (!this.gridData[i].disCode) {
                let warningMessage = this.getVariMessage("PLEASE_ENTER_DEFECT_CODE");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.gridData.length && !error;i++) {
                for (let j = 0; i != j && j < this.gridData.length && !error;j++) {
                    if ( this.gridData[j].disCode == this.gridData[i].disCode) {
                        let warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        error = true;
                        break;
                    }
                }
            }
        }

        return error;
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        this.selectedRelation.isDelete = 'T';
        let params = {
            "ncTypeToDispCodeRelationList": [this.selectedRelation],
            "businessUnit": this.domain.ncType.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
