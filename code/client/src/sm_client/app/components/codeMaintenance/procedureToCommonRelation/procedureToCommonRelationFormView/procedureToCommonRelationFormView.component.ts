import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcedureToCommonRelationFormViewService } from './procedureToCommonRelationFormView.service';
import { ProcedureToCommonRelationDomain } from '../procedureToCommonRelation.domain';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritRequestDTO.model';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GtCommToCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritResponseDTO.model';
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import { CommonCriteriaFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtCommToCritRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritRequestListDTO.model';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'procedure-to-common-relation-form-view',
    templateUrl: './procedureToCommonRelationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        CommonCriteriaFindFormComponent,
        DxTextBoxModule
    ]
})
export class ProcedureToCommonRelationFormView extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy {
    procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService;
    angularDataService: AngularDataService;
    domain: ProcedureToCommonRelationDomain;
    newProcedureToCommonRelationRecord: any;
    readOnly: boolean;
    procedureToCommonCodeRelGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    procedureToCommonCodeRelGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    procedureToCommCodeRelGridConfig: TipGridConfig<GtCommToCritResponseDTO>;
    procedureToCommCodeRelGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    oldRecord: GtCommToCritResponseDTO;
    selectedRelation: GtCommToCritResponseDTO;
    selectedRelationCopy: GtCommToCritResponseDTO;
    procedureToCommonRelationGridData: GtCommToCritResponseDTO[];
    gridDataCopyBeforeInserting: GtCommToCritResponseDTO[];
    originalProcedureToCommonRelationGridData: GtCommToCritResponseDTO[];
    relationDataEdited: boolean;
    newRec: number;
    multiSelectCommonCritFindForm: boolean;
    commonCodeGridKey: GtCommToCritResponseDTO;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set workOrderFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(element);
    }

    constructor(procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain,
        tipSharedService: TipSharedService, procedureToCommonRelationService: ProcedureToCommonRelationService, router: Router) {
        super("procedureToCommonRelationFormView", procedureToCommonRelationService, procedureToCommonRelationDomain, tipSharedService, router);
        this.procedureToCommonRelationFormViewService = procedureToCommonRelationFormViewService;
        this.domain = procedureToCommonRelationDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "PROCEDURE_CHANGED", () => {
            this.refreshProcedureToCommRelationGrid(); 
        });
        this.setRelationDataFlag(false);
        this.procedureToCommonCodeRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_CONTAINER;
        this.procedureToCommonCodeRelGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_GENERIC_NAME;   
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.procedureToCommCodeRelGridHelper = new GridHelper(this.angularDataService, this.procedureToCommonCodeRelGridContainer, 
                this.procedureToCommonCodeRelGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    refreshProcedureToCommRelationGrid(): void {
        if (this.domain.currentProcedureData && this.domain.currentProcedureData.length > 0) {
            this.selectedRelationIndex = 0;
            this.procedureToCommonRelationGridData = this.domain.currentProcedureData;
            this.selectedRelation = {};
        } else {
            this.procedureToCommonRelationGridData = [];
        }
        this.setRelationDataFlag(false);
    }

    loadGridConfigAndData (): void {
        this.procedureToCommCodeRelGridConfig = this.getListGridConfigs();
        this.loadProcedureToCommonRelationData();
    }

    loadProcedureToCommonRelationData() {
        this.fetchProcedureToCommonRelationListFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.procedureToCommonRelationGridData = this.domain.currentProcedureData;
                this.selectedRelation = {};
                this.selectedRelationIndex = 0;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    addCriteriaRelation(): void{
        this.setRelationDataFlag(true);
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "critCode":      "",
            "critCodeOrder": 0,
            "commRefNum":    this.domain.currentSelectedRecord.commRefNum,
            "isNew": true
        };
        this.procedureToCommonRelationGridData.push(params);
        this.selectedRelationIndex = this.procedureToCommonRelationGridData.length - 1;
        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
        dataGrid.refresh();
    }

    deleteCriteriaRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let selected :GtCommToCritRequestDTO[] = [];
        let deletingRecord: GtCommToCritRequestDTO = this.selectedRelation;
        deletingRecord.isDeleting = true;
        selected.push(deletingRecord);
        let params: GtCommToCritRequestListDTO = {
            "commRefNum":          this.domain.currentSelectedRecord.commRefNum,
            "gtCommtoCritRequest": lodash.cloneDeep(selected)
        };
        this.procedureToCommonRelationFormViewService.saveProcedureToCommCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.procedureToCommonRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.procedureToCommonRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                    }
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveProcedureToCommonRelationClick() {
        if(!this.isValidCriteriaCode()) {
            return;
        }
        let selectedRows = this.dataGrid.getGridInstance().getSelectedRowsData();
        let saverows = [];
        saverows.push(selectedRows[0]);
        this.saveProcedureToCommonRelation(saverows);
    }

    isValidCriteriaCode(): boolean {
        if (isNullOrEmptyString(this.selectedRelation.critCode)) {
            let warningMessage = this.vari[0].ENTER_A_VALID_CRITERIA_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.procedureToCommonRelationGridData.map(item => {
            return item.critCode;
        }).indexOf(this.selectedRelation.critCode) != this.procedureToCommonRelationGridData.map(item => {
            return item.critCode;
        }).lastIndexOf(this.selectedRelation.critCode)) {
            let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveProcedureToCommonRelation(resp : GtCommToCritRequestDTO[]) {
        this.newRec = this.selectedRelationIndex;
        let gtCommToCritRequestListDTO = {
            "commRefNum":          this.domain.currentSelectedRecord.commRefNum,
            "gtCommtoCritRequest": lodash.cloneDeep(resp)
        };
        return this.procedureToCommonRelationFormViewService.saveProcedureToCommCode(gtCommToCritRequestListDTO).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("saveCommonCriteria:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setRelationDataFlag(false);
                this.loadProcedureToCommonRelationData();
            }
        });
    }

    rowCancelChanges(): void {
        if (this.relationNewRecord == true) {
            this.procedureToCommonRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.procedureToCommonRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.procedureToCommonRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelationCopy);
            this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        }

        this.setRelationDataFlag(false);
    }

    setRelationDataFlag(input: boolean) {
        this.relationDataEdited = input;
        this.relationNewRecord = input;
    }

    getListGridConfigs() {
        let self: ProcedureToCommonRelationFormView = this;
        let gridConfig: TipGridConfig<GtCommToCritResponseDTO> = GridComponent.getGridDefaultConfig(this.procedureToCommonCodeRelGridContainer);
        gridConfig.columns = self.procedureToCommonRelationFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            if ( lodash.isEqual(this.selectedRelation, {})) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.procedureToCommonRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.procedureToCommonRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            }
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.procedureToCommonRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.procedureToCommonRelationGridData);
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == "critCodeOrder") {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    onCritCodeValueChanged(e: ValueChangedEvent): void {
		this.selectedRelation.critCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;
	}

    openCommonCriteriaFindForm(index?: number): void {
        this.multiSelectCommonCritFindForm = true;
        if (index != undefined) {
            this.commonCodeGridKey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.commonCodeGridKey != this.selectedRelation) {
                return;
            }
            this.originalProcedureToCommonRelationGridData = lodash.cloneDeep(this.procedureToCommonRelationGridData);
            this.oldRecord = this.commonCodeGridKey;
            this.multiSelectCommonCritFindForm = false;
        }
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("GT", this.multiSelectCommonCritFindForm);
        });
    }

    commonCriteriaFindFormGridClickOK(rows: GtCommCrit[]): void {
        if (this.multiSelectCommonCritFindForm) {
            this.saveProcedureToCommonRelationProcessing(rows);
        } else {
            this.commonCodeGridKey.critCode = rows[0].critCode;
            this.commonCodeGridKey.critCodeDesc = rows[0].critDesc;
            this.commonCodeGridKey.businessUnit = this.userData.businessUnit;
            this.relationDataEdited = true;
        }
    }

    saveProcedureToCommonRelationProcessing(data): void {
        if (this.multiSelectCommonCritFindForm) {
            this.saveCommonCriteria(data);
        } else {
            let exist = false;
            for (let j = 0;j < this.procedureToCommonRelationGridData.length;j++) {
                if (data[0].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCode = data[0].critCode;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].critCodeDesc = data[0].critDesc;
                this.procedureToCommonRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        
            }
        }
    }
    
    saveCommonCriteria(data): void {
        let dataToSave = [];
        let exist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.procedureToCommonRelationGridData.length; j++) {
                if (data[i].critCode === this.procedureToCommonRelationGridData[j].critCode) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }

            if (exist) {
                let warningMessage = this.vari[0].DUPLICATE_PROCEDURE_CODE_EXIST;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }

            if (!exist) {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.newRec = this.selectedRelationIndex;
                let param = {
                    "critCode":      data[i].critCode,
                    "critCodeOrder": '0',
                    "businessUnit":  this.userData.businessUnit,
                    "isNew":         true
                };
                dataToSave.push(param);
            }
        }

        if (dataToSave.length > 0) {
            this.saveProcedureToCommonRelation(dataToSave);
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
