// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeRelTaskPlanTemplateService } from './apqTypeRelTaskPlanTemplate.service';
import { ApqTypeService } from '../../apqType.service';
import { ApqTypeDomain } from '../../apqType.domain';
import ApqTypeCommonController from '../../apqTypeCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ApqTypeTaskPlanTempRelDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeTaskPlanTempRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TaskPlanTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'apq-type-rel-task-plan-template',
    templateUrl: './apqTypeRelTaskPlanTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LanguageOptionsComponent,
        TaskPlanTemplateFindFormComponent
    ],    
})
export class ApqTypeRelTaskPlanTemplate extends ApqTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ApqTypeTaskPlanTempRelDTO, ApqTypeDomain, ApqTypeRelTaskPlanTemplateService> {

    domain: ApqTypeDomain;
    fromModule: string;
    relationService: ApqTypeRelTaskPlanTemplateService;
    selectedRelationIndex: number;
    selectedRelation: ApqTypeTaskPlanTempRelDTO;
    selectedRelationOriginalData: ApqTypeTaskPlanTempRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: ApqTypeTaskPlanTempRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ApqTypeTaskPlanTempRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("apqTypeRelTaskPlanTemplateGrid") dataGrid: GridComponent;
    @ViewChild(TaskPlanTemplateFindFormComponent) taskPlanTemplateFindForm: TaskPlanTemplateFindFormComponent;

    constructor(relationService: ApqTypeRelTaskPlanTemplateService, tempEmptyParentDomain: ApqTypeDomain,
        tempEmptyParentService: ApqTypeService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeRelTaskPlanTemplate", tempEmptyParentService, tempEmptyParentDomain, navigationService, tipSharedService);
        this.relationService = relationService;
        this.domain = tempEmptyParentDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.fromModule = "APQ";
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME;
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
        this.loadGridData();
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

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeTaskPlanTempRelList != null) {
                        this.gridData = data.apqTypeTaskPlanTempRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ApqTypeTaskPlanTempRelDTO,
            ApqTypeDomain, ApqTypeRelTaskPlanTemplateService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("templateName", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        return gridConfig;
    }

    onTemplateNameValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.templateName = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
    }

    openTaskPlanTemplateFindForm(index) {
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.taskPlanTemplateFindForm.showFindForm();
        }
    }

    taskPlanTemplateFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].templateName) {
            this.selectedRelation.templateName = selectedRows[0].templateName;
            this.selectedRelation.templateDesc = selectedRows[0].templateDesc;
            this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "apqType":      this.domain.currentSelectedRecord.type,
            "templateName": null,
            "templateDesc": null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.taskPlanTemplateFindForm.showFindForm();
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
            "apqTypeTaskPlanTempRelRecord": this.selectedRelation
        };
        
        if (params.apqTypeTaskPlanTempRelRecord.templateName) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.apqTypeTaskPlanTempRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_TASK_PLAN_TEMPLATE"), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        let params = {
            "apqTypeTaskPlanTempRelRecord": this.selectedRelation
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
