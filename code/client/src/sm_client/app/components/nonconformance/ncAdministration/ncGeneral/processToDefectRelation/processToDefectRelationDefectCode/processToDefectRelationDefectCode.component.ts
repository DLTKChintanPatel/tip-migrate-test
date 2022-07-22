// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { ProcessToDefectRelationDefectCodeService } from './processToDefectRelationDefectCode.service';
import { ProcessToDefectRelationDomain } from '../processToDefectRelation.domain';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { ProcessToDefectRelationService } from '../processToDefectRelation.service';
import { ProcessToDefectRelationCommonController } from '../processToDefectRelationCommon.controller';
import { ProcessToDefectRelDTO } from 'src/sm_client/app/common/dataservice/dto/processToDefectRelDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ProcessDefectRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processDefectRelDeleteRequestDTO.model';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';
import { ProcessDefectRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processDefectRelSaveRequestDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
interface DefectCodeToSave extends GDefectCodes {
    gprocessToDefectRelPk?: number
};

@Component({
    selector: 'process-to-defect-relation-defect-code',
    templateUrl: './processToDefectRelationDefectCode.html'
})
export class ProcessToDefectRelationDefectCode extends ProcessToDefectRelationCommonController implements OnInit, OnDestroy {
    processToDefectRelationDefectCodeService: ProcessToDefectRelationDefectCodeService;
    dataService: DataService;
    domain: ProcessToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newProcessToDefectRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<ProcessToDefectRelDTO>;
    gridListHelper: GridHelper;
    processToDefectRelationGridData: ProcessToDefectRelDTO[];
    gridDataCopyBeforeInserting: ProcessToDefectRelDTO[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectDefectCodeFindForm: boolean;
    oldRecord: ProcessToDefectRelDTO;
    selectedRelation: ProcessToDefectRelDTO;
    selectedRelationCopy: ProcessToDefectRelDTO;
    selectedRelationIndex: number;
    defectGridkey: ProcessToDefectRelDTO;

    newRec: number;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(DefectCodeFindFormComponent) defectCodeFindFormComponent : DefectCodeFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(processToDefectRelationDefectCodeService: ProcessToDefectRelationDefectCodeService, dataService: DataService,
        processToDefectRelationDomain: ProcessToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService, processToDefectRelationService: ProcessToDefectRelationService) {
        super("processToDefectRelationDefectCode", processToDefectRelationService, dataService, messageDialogBoxService, 
            uiRouter, processToDefectRelationDomain, tipSharedService);

        this.processToDefectRelationDefectCodeService = processToDefectRelationDefectCodeService;
        this.domain = processToDefectRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_CODE_REL_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_CODE_REL_GRID_GENERIC_NAME;
        this.processToDefectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectCodeFindForm = false;
        this.oldRecord = {};

        this.newRec = 0;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "PROCESS_CODE_CHANGED", () => {
            this.refreshDefectCodeRelDataGrid();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, 
            this.gridListGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData () {
        this.gridListConfig = this.getListGridConfigs();
        this.loadProcessToDefectData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.processToDefectRelationDefectCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            if (!this.processToDefectRelationGridData || this.processToDefectRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
                || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.disableDeleteButton = this.selectedRelation.businessUnit != this.userData.businessUnit;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationIndex = this.processToDefectRelationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            this.disableDeleteButton = e.selectedRowsData.length > 0 && e.selectedRowsData[0].businessUnit != this.userData.businessUnit;
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }

            if (this.relationDataEdited == false) {
                //TODO: 
                // this.selectedRelationCopy = lodash.cloneDeep(e.data);
                this.newRec = this.processToDefectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            }
            this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gprocessToDefectRelPk = e.data.gprocessToDefectRelPk;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.processToDefectRelationGridData);
            }
        };
        return gridConfig;
    }

    addDefectCodeRelation() {
        this.setRelationEditedFlagValue(true);
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":      this.userData.businessUnit,
            "businessUnit":          this.userData.businessUnit,
            "gprocessToDefectRelPk": 0
        };
        this.processToDefectRelationGridData.push(params);
        this.selectedRelationIndex = this.processToDefectRelationGridData.length - 1;
        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        this.dataGrid.getGridInstance().selectRowsByIndexes([this.selectedRelationIndex]);

    }

    deleteDefectCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: ProcessDefectRelDeleteRequestDTO = {
            "gprocessToDefectRelPk": this.selectedRelation.gprocessToDefectRelPk,
            "processCode":  this.domain.currentSelectedRecord.processCode,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.processToDefectRelationDefectCodeService.deleteProcessToDefectCode(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.processToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.processToDefectRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                    }
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
                this.processToDefectRelationGridData = lodash.get(data, 'processDefectData', []);
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data: DefectCodeToSave[] = [];
        let param = {
            "gprocessToDefectRelPk": 0,
            "defectCode":      lodash.toUpper(this.selectedRelation.defectCode),
            "businessUnit":    this.selectedRelation.origBusinessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveProcessToDefectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.processToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.processToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.processToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.setRelationEditedFlagValue(false);
        this.relationNewRecord = false;
    }

    isNewDefectCodeAlreadyExists(newDefectCode: string) {
        let exists = false;
        for (let j = 0; j < this.processToDefectRelationGridData.length; j++) {
            exists = this.multiSelectDefectCodeFindForm ? this.processToDefectRelationGridData[j].defectCode == newDefectCode 
                : this.gridDataCopyBeforeInserting[j].defectCode == newDefectCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: DefectCodeToSave[]) {
        let params = {
            "gProcessToDefectRel": [],
            "processCode": undefined,
            "oldRecordKey": undefined,
            "businessUnit": undefined,
            "queryLbu": false
        };

        let exists = false;
        for (let i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].defectCode) {
                exists = this.isNewDefectCodeAlreadyExists(recordsToSave[i].defectCode);
                if (!exists) {
                    let processToDefectCodeRel = {
                        "gprocessToDefectRelPk": 0,
                        "processCode":         this.domain.currentSelectedRecord.processCode,
                        "defectCode":             recordsToSave[i].defectCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       recordsToSave[i].businessUnit,
                    };
                    params.gProcessToDefectRel.push(processToDefectCodeRel);
                    params.oldRecordKey = this.oldRecord.gprocessToDefectRelPk ? this.oldRecord.gprocessToDefectRelPk : 0;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_PROCESS_TO_DEFECT_REL_EXIST"), MESSAGE_DIALOG_BOX.OK);
                    if (recordsToSave[i].gprocessToDefectRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
                }
                params.processCode = lodash.get(this.domain, 'currentSelectedRecord.processCode');
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DEFECT_CODE, MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        return {
            "exists": exists,
            "params": params
        }
    }

    saveProcessToDefectRel(recordsToSave: DefectCodeToSave[]) {
        this.setRelationEditedFlagValue(false);
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: ProcessDefectRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.processToDefectRelationDefectCodeService.saveProcessToDefectCode(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    if (data.message == "ENTER_VALID_DEFECT_CODE" && this.oldRecord.gprocessToDefectRelPk != 0) {
                        this.loadProcessToDefectData();
                    }
                    if (!this.multiSelectDefectCodeFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    this.setRelationEditedFlagValue(false);
                    this.relationNewRecord = false;
                    this.multiSelectDefectCodeFindForm = false;
                    this.processToDefectRelationGridData = lodash.get(data, 'processDefectData', []);
                    // this.selectedRelation = this.processToDefectRelationGridData[0] ? this.processToDefectRelationGridData[0] : {};
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.setRelationEditedFlagValue(true);
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        return dateToFrmtDate(new Date());
    }

    onDefectCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.defectCode = lodash.toUpper(e.value);
	}

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    openGridDefectCodeFindForm(index: number) {
        this.defectGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && this.defectGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.processToDefectRelationGridData);
        this.oldRecord = this.defectGridkey;
        let findFormParams = {
            "moduleType": "NC"
        };

        this.multiSelectDefectCodeFindForm = false;
        this.defectCodeFindFormComponent.showFindForm(false, findFormParams);
    }

    openDefectCodeFindForm() {
        let findFormParams = {
            moduleType: "NC"
        };
        this.multiSelectDefectCodeFindForm = true;        
        this.defectCodeFindFormComponent.showFindForm(true, findFormParams);
    }

    defectCodeFindFormGridClickOK(data: DefectCodeFindFormEvent) {
        if (this.multiSelectDefectCodeFindForm) {
            this.saveProcessToDefectRel(data);
        } else {
            this.defectGridkey.defectCode = data[0].defectCode;
            this.defectGridkey.defLongDesc = data[0].defLongDesc;
            this.defectGridkey.whoModified = this.userData.loginId;
            this.defectGridkey.dateModified = this.getCurrentDate();
            this.defectGridkey.businessUnit = this.userData.businessUnit;
            this.defectGridkey.origBusinessUnit = data[0].businessUnit;
            this.setRelationEditedFlagValue(true);
            this.relationNewRecord = true;
        }
    }

    loadProcessToDefectData() {
        this.fetchProcessToDefectRelationDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.processToDefectRelationGridData = this.domain.processDefectData;
                // this.selectedRelation = this.processToDefectRelationGridData[0] ? this.processToDefectRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshDefectCodeRelDataGrid() {
        this.processToDefectRelationGridData = this.domain.processDefectData;
        if (this.processToDefectRelationGridData && this.processToDefectRelationGridData.length > 0) {
            this.selectedRelationIndex = 0;
            this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.setRelationEditedFlagValue(false);
    }

    setRelationEditedFlagValue(isEdited: boolean) {
        this.relationDataEdited = isEdited;
        this.domain.recordEdited = isEdited;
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
