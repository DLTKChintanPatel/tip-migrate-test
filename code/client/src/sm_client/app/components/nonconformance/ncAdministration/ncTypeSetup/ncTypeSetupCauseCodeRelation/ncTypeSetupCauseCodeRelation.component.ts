'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { NcTypeSetupCauseCodeRelationService } from './ncTypeSetupCauseCodeRelation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from 'src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NcTypeCcCdRel } from 'src/sm_client/app/common/dataservice/domain/ncTypeCcCdRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { CauseCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'nc-type-setup-cause-code-relation',
    templateUrl: './ncTypeSetupCauseCodeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        CauseCodeFindFormComponent
    ],    
})
export class NcTypeSetupCauseCodeRelation extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<NcTypeCcCdRel, NcTypeSetupDomain, NcTypeSetupCauseCodeRelationService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupCauseCodeRelationService;
    selectedRelationIndex: number;
    selectedRelation: NcTypeCcCdRel;
    selectedRelationOriginalData: NcTypeCcCdRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: NcTypeCcCdRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<NcTypeCcCdRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("ncTypeSetupCauseCodeRelationGrid") dataGrid: GridComponent;
    @ViewChild(CauseCodeFindFormComponent) causeCodeFindFormComponent: CauseCodeFindFormComponent;

    constructor(relationService: NcTypeSetupCauseCodeRelationService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupCauseCodeRelation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = ncTypeSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CAUSE_CODE_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CAUSE_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME;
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
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.getCauseCodeList().then(() => {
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

    loadGridData() {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().typeCode) {
            let params = {
                "typeCode": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncTypeToCauseCodeList != null) {
                        this.gridData = data.ncTypeToCauseCodeList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getCauseCodeList() {
        if (this.domain.causeCodeList && this.domain.causeCodeList.length == 0) {
            let params = {
                "causeCode":     "",
                "causeLongDesc": "",
                "moduleType":    "NC",
                "businessUnit":  this.userData.businessUnit
            };
            return firstValueFrom(this.relationService.findCauseCodeList(params)).then(data =>{
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.causeCodeList = data.causeCodeList;
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<NcTypeCcCdRel,
            NcTypeSetupDomain, NcTypeSetupCauseCodeRelationService>(this, gridColumns, this.domain);
        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("causeCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("causeCode", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'causeCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.maxLength = 3;
                    e.row.data.causeCode = args.value;
                    e.row.data.isEdited = "T";
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.causeCodeFindFormComponent.showFindForm("NC", true);
    }

    causeCodeFindFormGridMutipleClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.length > 0) {
            let duplicateFound = false;
            let rowsToAdd = [];

            for (let i = 0;i < selectedRowData.length;i++) {
                let causeCode = selectedRowData[i].causeCode;
                let isDuplicate = false;

                // Check if this cause code already exists in the grid
                for (let j = 0; j < this.gridData.length; j++) {
                    if (this.gridData[j].causeCode == causeCode && this.gridData[j].isDelete != "T") {
                        isDuplicate = true;
                        duplicateFound = true;
                        break;
                    }
                }

                // Only add if not a duplicate
                if (!isDuplicate) {
                    let row = {
                        "ncTypeCcCdRelPk":  0,
                        "ncType":           this.domain.ncType.typeCode,
                        "causeCode":        causeCode,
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
                let warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST");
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
            "causeCode":        "",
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
            let params = {
                "ncTypeToCauseCodeRelationList": this.gridData,
                "businessUnit":                  this.domain.ncType.businessUnit,
            };
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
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
            if (!this.gridData[i].causeCode) {
                let warningMessage = this.getVariMessage("PLEASE_ENTER_CAUSE_CODE");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.gridData.length && !error;i++) {
                for (let j = 0; i != j && j < this.gridData.length && !error;j++) {
                    if ( this.gridData[j].causeCode == this.gridData[i].causeCode) {
                        let warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST");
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
            "ncTypeToCauseCodeRelationList": [this.selectedRelation],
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
