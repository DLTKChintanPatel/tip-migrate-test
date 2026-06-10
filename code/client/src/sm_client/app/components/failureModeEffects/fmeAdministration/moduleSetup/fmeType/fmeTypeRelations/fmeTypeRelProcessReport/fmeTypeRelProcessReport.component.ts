'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeRelProcessReportService } from './fmeTypeRelProcessReport.service';
import { FmeTypeService } from './../../fmeType.service';
import { FmeTypeDomain } from '../../fmeType.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FmeTypeCommonController } from '../../fmeTypeCommon.controller';
import { FmeTypeRptTypeRel } from 'src/sm_client/app/common/dataservice/domain/fmeTypeRptTypeRel.model';
import { FmeProcessReportTypeRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeProcessReportTypeRelSaveUpdateRequestDTO.model';
import { FmeProcessReportTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeProcessReportTypeRelListRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { FmeProcessReport } from 'src/sm_client/app/common/dataservice/domain/fmeProcessReport.model';
import { DevExtremeModule } from 'devextreme-angular';

@Component({
    selector: 'fme-type-rel-process-report',
    templateUrl: './fmeTypeRelProcessReport.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DevExtremeModule
    ]
})
export class FmeTypeRelProcessReportComponent extends FmeTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<FmeTypeRptTypeRel, FmeTypeDomain, FmeTypeRelProcessReportService> {

    domain: FmeTypeDomain;
    relationService: FmeTypeRelProcessReportService;
    selectedRelationIndex: number;
    selectedRelation: FmeTypeRptTypeRel;
    selectedRelationOriginalData: FmeTypeRptTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    gridData: FmeTypeRptTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<FmeTypeRptTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("fmeTypeRelProcessReportGrid") dataGrid: GridComponent;
    processReportList: FmeProcessReport[];

    constructor(relationService: FmeTypeRelProcessReportService, FmeTypeDomain: FmeTypeDomain,
        FmeTypeService: FmeTypeService, tipSharedService: TipSharedService, router: Router) {
        super("fmeTypeRelProcessReport", FmeTypeDomain, tipSharedService, FmeTypeService, router);
        this.relationService = relationService;
        this.domain = FmeTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "FME_TYPE_RECORD_CHANGED", () => {
            this.setEditingAccess();
            this.loadGridData();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadProcessReportList();
        this.setEditingAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    loadProcessReportList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: BaseRequestDTO = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.relationService.getFmeProcessReportList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeProcessReportList != null) {
                        this.processReportList = data.fmeProcessReportList;
                    } else {
                        this.processReportList = [];
                    }
                    this.loadGridData();
                }
            });
        } else {
            this.processReportList = [];
            this.loadGridData();
        }
    }

    loadGridData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: FmeProcessReportTypeRelListRequestDTO = {
                "fmeRptType":   this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeReportTypeRelList != null) {
                        this.gridData = data.fmeTypeReportTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<FmeTypeRptTypeRel,
            FmeTypeDomain, FmeTypeRelProcessReportService>(this, gridColumns, this.domain);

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
            if (e.dataField == 'fmeRptType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.fmeRptType = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: FmeTypeRptTypeRel = {
            "fmeType":      this.domain.currentSelectedRecord.type,
            "fmeRptType":   "",
            "businessUnit": this.userData.businessUnit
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
        let params: FmeProcessReportTypeRelSaveUpdateRequestDTO = {
            "fmeTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":               this.userData.businessUnit
        };
        if (params.fmeTypeReportTypeRelRecord.fmeRptType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.fmeTypeReportTypeRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: FmeProcessReportTypeRelSaveUpdateRequestDTO = {
            "fmeTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":               this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
