// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeRelTaskPlanTemplateService } from './cmTypeRelTaskPlanTemplate.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { CmTypeTaskPlanTempRelDTO } from 'src/sm_client/app/common/dataservice/dto/CmTypeTaskPlanTempRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeCommonController } from '../../cmTypeCommon.controller';
import { CmTypeDomain } from '../../cmType.domain';
import { CmTypeService } from '../../cmType.svc';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CmTypeTaskPlanTempRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeTaskPlanTempRelUpdateSaveRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TaskPlanTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/gTaskPlanTemplateUpper.model';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';

@Component({
    selector: 'cm-type-rel-task-plan-template',
    templateUrl: './cmTypeRelTaskPlanTemplate.html'
})
export class CmTypeRelTaskPlanTemplateComponent extends CmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CmTypeTaskPlanTempRelDTO, CmTypeDomain, CmTypeRelTaskPlanTemplateService> {

    relationService: CmTypeRelTaskPlanTemplateService;
    selectedRelationIndex: number;
    selectedRelation: CmTypeTaskPlanTempRelDTO;
    selectedRelationOriginalData: CmTypeTaskPlanTempRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    gridData: CmTypeTaskPlanTempRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CmTypeTaskPlanTempRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    taskPlanTemplateFindForm = new LazyLoadedChildHelper<TaskPlanTemplateFindFormComponent>();
    @ViewChild(TaskPlanTemplateFindFormComponent) set taskPlanTemplateFindFormInit(element: TaskPlanTemplateFindFormComponent) {
        this.taskPlanTemplateFindForm.componentSetter(element);
    }
    @ViewChild("cmTypeRelTaskPlanTemplateGrid") dataGrid: GridComponent;

    constructor(relationService: CmTypeRelTaskPlanTemplateService, cmTypeDomain: CmTypeDomain,
        cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeRelTaskPlanTemplate", cmTypeDomain, cmTypeService, tipSharedService);
        this.relationService = relationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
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

    loadGridData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeTaskPlanTempRelList != null) {
                        this.gridData = data.cmTypeTaskPlanTempRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CmTypeTaskPlanTempRelDTO,
            CmTypeDomain, CmTypeRelTaskPlanTemplateService>(this, gridColumns, this.domain);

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

    showFindFormEllipsis(data) {
        return this.relationIsScreenReadOnly && data.businessUnit == this.userData.businessUnit;
    }

    openTaskPlanTemplateFindForm(index: number) {
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.taskPlanTemplateFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    taskPlanTemplateFindFormGridClickOK(selectedRow: GTaskPlanTemplateUpper[]) {
        if (selectedRow && selectedRow.length > 0) {
            this.selectedRelation.templateName = selectedRow[0].templateName;
            this.selectedRelation.templateDesc = selectedRow[0].templateDesc;
            this.selectedRelation.origBusinessUnit = selectedRow[0].businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    onTemplateNameValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.domain.relationDataEdited = true;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: CmTypeTaskPlanTempRelDTO = {
            "cmType":       this.domain.currentSelectedRecord.type,
            "templateName": null,
            "templateDesc": null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openTaskPlanTemplateFindForm(this.selectedRelationIndex);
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
        let params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO = {
            "cmTypeTaskPlanTempRelRecord": this.selectedRelation
        };
        if (params.cmTypeTaskPlanTempRelRecord.templateName) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.cmTypeTaskPlanTempRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_TASK_PLAN_TEMPLATE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: CmTypeTaskPlanTempRelUpdateSaveRequestDTO = {
            "cmTypeTaskPlanTempRelRecord": this.selectedRelation
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
