// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeRelProcessReportService } from './cmTypeRelProcessReport.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeDomain } from '../../cmType.domain';
import { CmTypeService } from '../../cmType.svc';
import { CmTypeCommonController } from '../../cmTypeCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CmTypeRptTypeRel } from 'src/sm_client/app/common/dataservice/domain/cmTypeRptTypeRel.model';
import { CmTypeReportTypeRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeReportTypeRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { CmProcessReportListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/cmProcessReportListResponseDTO.model';

@Component({
    selector: 'cm-type-rel-process-report',
    templateUrl: './cmTypeRelProcessReport.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class CmTypeRelProcessReportComponent extends CmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CmTypeRptTypeRel, CmTypeDomain, CmTypeRelProcessReportService> {

    selectedRelationIndex: number;
    selectedRelation: CmTypeRptTypeRel;
    selectedRelationOriginalData: CmTypeRptTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: CmTypeRptTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CmTypeRptTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    processReportList: string[];
    @ViewChild("cmTypeRelProcessReportGrid") dataGrid: GridComponent;

    constructor(public relationService: CmTypeRelProcessReportService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeRelProcessReport", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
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
        await this.loadProcessReportList();
        this.gridConfig = this.getGridConfig();
    }

    async loadProcessReportList(): Promise<void> {
        let params: BaseRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        await this.relationService.getCmProcessReportList(params).toPromise().then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.cmProcessReportList != null) {
                    this.processReportList = data.cmProcessReportList.map((item) => {
                        return item.cmRptType;
                    });
                } else {
                    this.processReportList = [];
                }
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
                    if (data.cmTypeReportTypeRelList != null) {
                        this.gridData = data.cmTypeReportTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<CmTypeRptTypeRel> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.processReportList);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CmTypeRptTypeRel,
            CmTypeDomain, CmTypeRelProcessReportService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("cmRptType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("cmRptType", "allowEditing", true);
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
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'cmRptType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.cmRptType = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: CmTypeRptTypeRel = {
            "cmType":       this.domain.currentSelectedRecord.type,
            "cmRptType":    "",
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
        let params: CmTypeReportTypeRelUpdateSaveRequestDTO = {
            "cmTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":              this.userData.businessUnit
        };
        if (params.cmTypeReportTypeRelRecord.cmRptType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message).then(() => {
                        if (data.message == "DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL" || data.message == "PLEASE_ENTER_VALID_PROCESS_REPORT"
                        || data.message == "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING") {
                            this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelation, "cmRptType");
                        }
                    })
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.cmTypeReportTypeRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.showWarningMessage("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING").then(() => {
                this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelation, "cmRptType");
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
        let params: CmTypeReportTypeRelUpdateSaveRequestDTO = {
            "cmTypeReportTypeRelRecord": this.selectedRelation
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
                super.cleanup();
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
