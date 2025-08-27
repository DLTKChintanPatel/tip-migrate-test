// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeRelProcessReportService } from './apqTypeRelProcessReport.service';
import { ApqTypeService } from '../../apqType.service';
import { ApqTypeDomain } from '../../apqType.domain';
import ApqTypeCommonController from '../../apqTypeCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ApqTypeRptTypeRel } from 'src/sm_client/app/common/dataservice/domain/apqTypeRptTypeRel.model';
import { ApqProcessReport } from 'src/sm_client/app/common/dataservice/domain/apqProcessReport.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';

@Component({
    selector: 'apq-type-rel-process-report',
    templateUrl: './apqTypeRelProcessReport.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class ApqTypeRelProcessReport extends ApqTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ApqTypeRptTypeRel, ApqTypeDomain, ApqTypeRelProcessReportService> {

    domain: ApqTypeDomain;
    relationService: ApqTypeRelProcessReportService;
    selectedRelationIndex: number;
    selectedRelation: ApqTypeRptTypeRel;
    selectedRelationOriginalData: ApqTypeRptTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: ApqTypeRptTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ApqTypeRptTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    processReportList: ApqProcessReport[];
    @ViewChild("apqTypeRelProcessReportGrid") dataGrid: GridComponent;

    constructor(relationService: ApqTypeRelProcessReportService, apqTypeDomain: ApqTypeDomain,
        apqTypeService: ApqTypeService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeRelProcessReport", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.relationService = relationService;
        this.domain = apqTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "APQ_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.loadProcessReportList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.userData?.menuAccessMap?.APQfrmApqType1080?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit);
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadProcessReportList() {
        let params = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.relationService.getApqProcessReportList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.apqProcessReportList != null) {
                    this.processReportList = data.apqProcessReportList;
                } else {
                    this.processReportList = [];
                }
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "apqRptType": this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeReportTypeRelList != null) {
                        this.gridData = data.apqTypeReportTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        var self = this;
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.processReportList);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ApqTypeRptTypeRel,
            ApqTypeDomain, ApqTypeRelProcessReportService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("apqRptType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("apqRptType", "allowEditing", true);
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
            if (e.parentType == 'dataRow' && e.dataField == 'apqRptType') {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.apqRptType = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "apqType":      this.domain.currentSelectedRecord.type,
            "apqRptType":   "",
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
        let params = {
            "apqTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":               this.userData.businessUnit
        };

        if (params.apqTypeReportTypeRelRecord.apqRptType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.apqTypeReportTypeRelRecord;
                        this.selectedRelation = this.gridData[index];
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_TYPE_WITH_RELATIONS_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "apqTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":               this.selectedRelation.businessUnit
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
}
