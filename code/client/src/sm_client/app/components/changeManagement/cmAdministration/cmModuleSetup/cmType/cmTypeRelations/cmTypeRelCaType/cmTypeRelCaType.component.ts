// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeRelCaTypeService } from './cmTypeRelCaType.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeCaTypeRel } from 'src/sm_client/app/common/dataservice/domain/cmTypeCaTypeRel.model';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CmTypeDomain } from '../../cmType.domain';
import { CmTypeService } from '../../cmType.svc';
import { CmTypeCommonController } from '../../cmTypeCommon.controller';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { CmTypeCaTypeRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeCaTypeRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
    selector: 'cm-type-rel-ca-type',
    templateUrl: './cmTypeRelCaType.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class CmTypeRelCaTypeComponent extends CmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CmTypeCaTypeRel, CmTypeDomain, CmTypeRelCaTypeService> {

    selectedRelationIndex: number;
    selectedRelation: CmTypeCaTypeRel;
    selectedRelationOriginalData: CmTypeCaTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: CmTypeCaTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CmTypeCaTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    caTypeLookUpData: string[];
    @ViewChild("cmTypeRelCaTypeGrid") dataGrid: GridComponent;

    constructor(public relationService: CmTypeRelCaTypeService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeRelCaType", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_CA_TYPE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData?.menuAccessMap?.CMfrmCmType1135?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    async loadData(): Promise<void> {
        this.loadGridData();
        await this.loadCaTypeList();
        this.gridConfig = this.getGridConfig();
    }

    async loadCaTypeList(): Promise<void> {
        let params: CaTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        await this.relationService.getCaTypeList(params).toPromise().then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.caTypeLookUpData = data.caTypeList.map(item => item.type);
            }
        });
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: CmTypeRequestDTO = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.cmTypeCaTypeRelList != null) {
                        this.gridData = data.cmTypeCaTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<CmTypeCaTypeRel> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.caTypeLookUpData);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CmTypeCaTypeRel,
            CmTypeDomain, CmTypeRelCaTypeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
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
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    if ( e.dataField == "caType" ) {
                        this.domain.relationDataEdited = true;
                        e.row.data.caType = args.value;
                    }
                };
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: CmTypeCaTypeRel = {
            "cmType":       this.domain.currentSelectedRecord.type,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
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

    saveRelationChanges(): void {
        this.dataGrid.getGridInstance().saveEditData().then(() => {
            this.saveRelation();
        });
    }

    saveRelation(): void {
        let params: CmTypeCaTypeRelUpdateSaveRequestDTO = {
            "cmTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":          this.userData.businessUnit
        };
        if (params.cmTypeCaTypeRelRecord.caType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message).then(() => {
                        if (data.message == "DUPLICATE_CM_TYPE_TO_CA_TYPE_REL" || data.message == "PLEASE_ENTER_VALID_CA_TYPE") {
                            this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelation, "caType");
                        }
                    });
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.cmTypeCaTypeRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.showWarningMessage("PLEASE_ENTER_VALID_CA_TYPE").then(() => {
                this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelation, "caType");
            });
        }
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: CmTypeCaTypeRelUpdateSaveRequestDTO = {
            "cmTypeCaTypeRelRecord": this.selectedRelation
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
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

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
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
