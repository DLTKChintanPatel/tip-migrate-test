'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { NcTypeSetupCaTypeRelationService } from './ncTypeSetupCaTypeRelation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from 'src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CaRelationDTO } from 'src/sm_client/app/common/dataservice/dto/CaRelationDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
@Component({
    selector: 'nc-type-setup-ca-type',
    templateUrl: './ncTypeSetupCaTypeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class NcTypeSetupCaTypeRelation extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CaRelationDTO, NcTypeSetupDomain, NcTypeSetupCaTypeRelationService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupCaTypeRelationService;
    selectedRelationIndex: number;
    selectedRelation: CaRelationDTO;
    selectedRelationOriginalData: CaRelationDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: CaRelationDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CaRelationDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("ncTypeSetupCaTypeGrid") dataGrid: GridComponent;
    caTypeList: CaType[];

    constructor(relationService: NcTypeSetupCaTypeRelationService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupCaType", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = ncTypeSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_NC_TYPE_LIST_GRID_GENERIC_NAME;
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
        this.loadGridData();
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
                "ncType": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caRelation != null) {
                        this.gridData = data.caRelation;
                    } else {
                        this.gridData = [];
                    }
                    this.caTypeList = data.caTypeList;
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaRelationDTO,
            NcTypeSetupDomain, NcTypeSetupCaTypeRelationService>(this, gridColumns, this.domain);

        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;
        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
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
            if (e.dataField == 'type') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.type = args.value;
                    e.row.data.isEdited = "T";
                    this.domain.relationDataEdited = true;
                    this.updateDesc(e.row.data);
                };
            }
        };

        return gridConfig;
    }

    updateDesc(row) {
        for (var i = 0; i < this.caTypeList.length ; i++) {
            if (row.type == this.caTypeList[i].type) {
                row.typeDesc = this.caTypeList[i].typeDesc;
                row.businessUnit = this.userData.businessUnit;
                row.origBusinessUnit = this.caTypeList[i].businessUnit;
                break;
            } else {
                row.typeDesc = "";
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "type":         "",
            "typeDesc":     "",
            "businessUnit": ""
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

    isSaveInvalid() {
        let error = false;
        for (let i = 0; i < this.gridData.length; i++) {
            if (!this.gridData[i].type) {
                let warningMessage = this.getVariMessage("PLEASE_ENTER_CA_TYPE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0; i < this.gridData.length && !error; i++) {
                for (let j = 0; i != j && j < this.gridData.length && this.gridData[i].isEdited == "T" && !error; j++) {
                    if (this.gridData[j].type == this.gridData[i].type) {
                        let warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_TO_CA_TYPE_EXIST");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        error = true;
                        break;
                    }
                }
            }
        }
        return error;
    }

    saveRelationChanges() {
        if (!this.isSaveInvalid()) {
            let params = {
                "caTypeRelation": this.gridData,
                "ncType":         this.domain.originalNcType.typeCode,
                "businessUnit":   this.userData.businessUnit,
            };
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData = data.caRelation;
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let backupGridData = lodash.cloneDeep(this.gridData);
        this.removeFromRelationGrid();
        let params = {
            "caTypeRelation": this.gridData,
            "ncType":         this.domain.originalNcType.typeCode,
            "businessUnit":   this.userData.businessUnit,
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.gridData = lodash.cloneDeep(backupGridData);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridData = data.caRelation;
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
