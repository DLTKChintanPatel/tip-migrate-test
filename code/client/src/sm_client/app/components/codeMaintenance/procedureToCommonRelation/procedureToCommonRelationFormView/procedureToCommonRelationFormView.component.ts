// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ProcedureToCommonRelationFormViewService } from './procedureToCommonRelationFormView.service';
import { ProcedureToCommonRelationDomain } from '../procedureToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtCommToCritRequestDTO.model';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GtCommToCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritResponseDTO.model';
import lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import { CommonCriteriaFindFormComponent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'procedure-to-common-relation-form-view',
    templateUrl: './procedureToCommonRelationFormView.html'
})
export class ProcedureToCommonRelationFormView extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy {
    procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService;
    dataService: DataService;
    domain: ProcedureToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newProcedureToCommonRelationRecord: any;
    vari: any[];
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
    @ViewChild(CommonCriteriaFindFormComponent) set workOrderFindFormInit(e: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(e);
    }

    constructor(procedureToCommonRelationFormViewService: ProcedureToCommonRelationFormViewService, dataService: DataService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain,
        uiRouter: UIRouter, tipSharedService: TipSharedService, procedureToCommonRelationService: ProcedureToCommonRelationService) {
        super("procedureToCommonRelationFormView", procedureToCommonRelationService, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);

        this.procedureToCommonRelationFormViewService = procedureToCommonRelationFormViewService;
        this.domain = procedureToCommonRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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

    ngAfterViewInit() {
        this.procedureToCommCodeRelGridHelper = new GridHelper(this.dataService, this.procedureToCommonCodeRelGridContainer, 
                this.procedureToCommonCodeRelGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    refreshProcedureToCommRelationGrid() {
        if (this.domain.currentProcedureData && this.domain.currentProcedureData.length > 0) {
            this.selectedRelationIndex = 0;
            this.procedureToCommonRelationGridData = this.domain.currentProcedureData;
            this.selectedRelation = {};
        }
        this.setRelationDataFlag(false);
    }

    loadGridConfigAndData () {
        this.procedureToCommCodeRelGridConfig = this.getListGridConfigs();
        this.getCommonRelationList();
    }

   getCommonRelationList() {
        let param = {
            "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        return this.dataService.getCommonRelationList(param).then(data => {
            $log.info("getCommonCriteria:", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.procedureToCommonRelationGridData = data.data.gtCommToCritList;
                this.selectedRelation = {};
                this.selectedRelationIndex = 0;
            }
        });
    }

    loadProcedureToCommonRelationData() {
        this.fetchProcedureToCommonRelationListFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.procedureToCommonRelationGridData = this.domain.currentProcedureData;
                this.selectedRelation = this.procedureToCommonRelationGridData[0] ? this.procedureToCommonRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    addCriteriaRelation() {
        var self = this;
        this.setRelationDataFlag(true);
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "critCode":      "",
            "critCodeOrder": 0,
            "isNew":         true,
            "commRefNum":    this.domain.currentSelectedRecord.commRefNum
        };
        this.procedureToCommonRelationGridData.push(params);
        this.selectedRelationIndex = this.procedureToCommonRelationGridData.length - 1;
        this.selectedRelation = this.procedureToCommonRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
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
        let params = {
            "commRefNum":          this.domain.currentSelectedRecord.commRefNum,
            "gtCommtoCritRequest": lodash.cloneDeep(selected)
        };
        this.dataService.saveOrUpdateProceduretoCommonRel(params).then(data => {
            if (data.data.message) {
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

    isValidCriteriaCode() {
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
            $log.info("saveCommonCriteria:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setRelationDataFlag(false);
                this.loadProcedureToCommonRelationData();
            }
        });
    }

    rowCancelChanges() {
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
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.procedureToCommonCodeRelGridContainer);
        gridConfig.columns = self.procedureToCommonRelationFormViewService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if ( lodash.isEqual(this.selectedRelation, {})) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.procedureToCommonRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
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
            $log.info('onRowClick', e);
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
            $log.info('onEditingStart', e);
            var index = self.procedureToCommonRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.procedureToCommonRelationGridData);
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "critCodeOrder") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    onCritCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.critCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;
	}

    openCommonCriteriaFindForm(index?: number) {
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

    commonCriteriaFindFormGridClickOK(rows: GtCommCrit[]) {
        if (this.multiSelectCommonCritFindForm) {
            this.saveProcedureToCommonRelationProcessing(rows);
        } else {
            this.commonCodeGridKey.critCode = rows[0].critCode;
            this.commonCodeGridKey.critCodeDesc = rows[0].critDesc;
            this.commonCodeGridKey.businessUnit = this.userData.businessUnit;
            this.relationDataEdited = true;
        }
    }

    saveProcedureToCommonRelationProcessing(data) {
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
    
    saveCommonCriteria(data) {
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

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
