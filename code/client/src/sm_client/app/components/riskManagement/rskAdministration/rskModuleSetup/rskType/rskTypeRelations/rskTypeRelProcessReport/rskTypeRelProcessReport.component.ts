'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelProcessReportService } from './rskTypeRelProcessReport.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypeRptTypeRel } from 'src/sm_client/app/common/dataservice/domain/rskTypeRptTypeRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRelProcessReportTypeSaveUpdateRequestDTO.model';
import { RskProcessReportTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskProcessReportTypeRelListRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';

@Component({
    selector: 'rsk-type-rel-process-report',
    templateUrl: './rskTypeRelProcessReport.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class RskTypeRelProcessReport extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<RskTypeRptTypeRel, RskTypeDomain, RskTypeRelProcessReportService> {

    selectedRelationIndex: number;
    selectedRelation: RskTypeRptTypeRel;
    selectedRelationOriginalData: RskTypeRptTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: RskTypeRptTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<RskTypeRptTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    processReportList: string[];
    @ViewChild("rskTypeRelProcessReportGrid") dataGrid: GridComponent;

    constructor(public relationService: RskTypeRelProcessReportService, domain: RskTypeDomain, RskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelProcessReport", domain, RskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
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
        if (this.userData?.menuAccessMap?.RSKfrmRskType1124?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    async loadData(): Promise<void> {
        await this.loadProcessReportList();
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    async loadProcessReportList(): Promise<void> {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getRskProcessReportList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskProcessReportList != null) {
                        this.processReportList = data.rskProcessReportList.map(item => item.rskRptType);
                    } else {
                        this.processReportList = [];
                    }
                }
            });
        } else {
            this.processReportList = [];
        }
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: RskProcessReportTypeRelListRequestDTO = {
                "rskType": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData = data.rskTypeReportTypeRelList ?? [];
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypeRptTypeRel> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.vari[0], this.processReportList);
        let gridConfig: TipGridConfig<RskTypeRptTypeRel> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypeRptTypeRel,
            RskTypeDomain, RskTypeRelProcessReportService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("rskRptType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("rskRptType", "allowEditing", true);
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
            if (e.parentType == 'dataRow' && e.dataField == 'reportSetupType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.reportSetupType = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: RskTypeRptTypeRel = {
            "rskType":         this.domain.currentSelectedRecord.type,
            "reportSetupType": "",
            "businessUnit":    this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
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
        let params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO = {
            "rskTypeRptTypeRel": this.selectedRelation,
            "businessUnit":      this.userData.businessUnit
        };
        if (params.rskTypeRptTypeRel.reportSetupType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "reportSetupType");
                        });
                    }
                } else {
                    let index: number = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeProcessReportRelRecord;
                    } else {
                        this.gridData.push(data.rskTypeProcessReportRelRecord);
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.showMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "reportSetupType");
            });
        }
    }

    openDeleteRelationConfirmation(): void {
        this.showMessage("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO = {
            "rskTypeRptTypeRel": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
        if (this.gridData && this.gridData.length > 0) {
            let index: number = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }
}
