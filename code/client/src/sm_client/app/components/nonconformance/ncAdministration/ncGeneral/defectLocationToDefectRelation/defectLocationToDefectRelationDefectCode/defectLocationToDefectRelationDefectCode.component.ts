// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { DefectLocationToDefectRelationDefectCodeService } from './defectLocationToDefectRelationDefectCode.service';
import { DefectLocationToDefectRelationDomain } from '../defectLocationToDefectRelation.domain';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DefectLocationToDefectRelationCommonController } from '../defectLocationToDefectRelationCommon.controller';
import { DefectLocationToDefectRelationService } from '../defectLocationToDefectRelation.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DefectLocationDefectRelDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelDTO.model';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';
import { DefectLocationDefectRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelSaveRequestDTO.model';
import { DefectLocationDefectRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelDeleteRequestDTO.model';

interface DefectCodeToSave extends GDefectCodes {
    gdefectLocRelPk?: number
};

@Component({
    selector: 'defect-location-to-defect-relation-defect-code',
    templateUrl: './defectLocationToDefectRelationDefectCode.html'
})
export class DefectLocationToDefectRelationDefectCode extends DefectLocationToDefectRelationCommonController implements OnInit, OnDestroy {
    defectLocationToDefectRelationDefectCodeService: DefectLocationToDefectRelationDefectCodeService;
    dataService: DataService;
    domain: DefectLocationToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    readOnly: boolean;
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<DefectLocationDefectRelDTO>;
    gridListHelper: GridHelper;
    defectLocationToDefectRelationGridData: DefectLocationDefectRelDTO[];
    gridDataCopyBeforeInserting: DefectLocationDefectRelDTO[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectDefectCodeFindForm: boolean;
    oldRecord: DefectLocationDefectRelDTO;
    selectedRelation: DefectLocationDefectRelDTO;
    selectedRelationCopy: DefectLocationDefectRelDTO;
    selectedRelationIndex: number;
    defectGridkey: DefectLocationDefectRelDTO;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DefectCodeFindFormComponent) defectCodeFindFormComponent : DefectCodeFindFormComponent;

    constructor(defectLocationToDefectRelationDefectCodeService: DefectLocationToDefectRelationDefectCodeService, dataService: DataService,
        defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService, defectLocationToDefectRelationService: DefectLocationToDefectRelationService) {
        super("defectLocationToDefectRelationDefectCode", defectLocationToDefectRelationService, dataService, messageDialogBoxService, 
            uiRouter, defectLocationToDefectRelationDomain, tipSharedService);

        this.defectLocationToDefectRelationDefectCodeService = defectLocationToDefectRelationDefectCodeService;
        this.domain = defectLocationToDefectRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.DEFECT_LOC_TO_DEFECT_CODE_REL_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.DEFECT_LOC_TO_DEFECT_CODE_REL_GRID_GENERIC_NAME;
        this.defectLocationToDefectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectCodeFindForm = false;
        this.oldRecord = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "DEFECT_LOCATION_CHANGED", () => {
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
        this.loadDefectCodeRelData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.defectLocationToDefectRelationDefectCodeService.getListGridColumns(this.vari[0]);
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
            let lastSelectedRow = this.selectedRelation;
            if (!this.defectLocationToDefectRelationGridData || this.defectLocationToDefectRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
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
                if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("defectCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("defectCode", "allowEditing", true);
                }
            }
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
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gdefectLocRelPk = e.data.gdefectLocRelPk;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.defectLocationToDefectRelationGridData);
            }
        };
        return gridConfig;
    }

    addDefectCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":       this.userData.businessUnit,
            "businessUnit":           this.userData.businessUnit,
            "gdefectLocRelPk": 0
        };
        this.defectLocationToDefectRelationGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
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
        let params: DefectLocationDefectRelDeleteRequestDTO = {
            "gdefectLocRelPk": this.selectedRelation.gdefectLocRelPk,
            "defectLocation":  this.domain.currentSelectedRecord.defectLocation,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.defectLocationToDefectRelationDefectCodeService.deleteDefectLocationToDefectCode(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.defectLocationToDefectRelationGridData = lodash.get(data, 'defectLocationDefectData', []);
                this.domain.defectLocationDefectData = lodash.get(data, 'defectLocationDefectData', []);
                // this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData; TODO:
                this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data: DefectCodeToSave[] = [];
        let param: DefectCodeToSave = {
            "gdefectLocRelPk": 0,
            "defectCode":      this.selectedRelation.defectCode ? lodash.toUpper(this.selectedRelation.defectCode) : null,
            "businessUnit":    this.selectedRelation.origBusinessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveDefectLocationToDefectRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.defectLocationToDefectRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.defectLocationToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.defectLocationToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.defectLocationToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    isNewDefectCodeAlreadyExists(newDefectCode: string) {
        let exists = false;
        for (let j = 0; j < this.defectLocationToDefectRelationGridData.length; j++) {
            exists = this.multiSelectDefectCodeFindForm ? this.defectLocationToDefectRelationGridData[j].defectCode == newDefectCode 
                : this.gridDataCopyBeforeInserting[j].defectCode == newDefectCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: DefectCodeToSave[]) {
        let params = {
            "gDefectLocationDefectRel": [],
            "defectLocation": undefined,
            "oldRecordKey": undefined,
            "businessUnit": undefined,
            "queryLbu": false
        };

        let exists = false;
        for (let i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].defectCode) {
                exists = this.isNewDefectCodeAlreadyExists(recordsToSave[i].defectCode);
                if (!exists) {
                    let defectLocationProgramRel = {
                        "gdefectLocRelPk": 0,
                        "defectLocation":         this.domain.currentSelectedRecord.defectLocation,
                        "defectCode":             recordsToSave[i].defectCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       recordsToSave[i].businessUnit,
                    };
                    params.gDefectLocationDefectRel.push(defectLocationProgramRel);
                    params.oldRecordKey = this.oldRecord.gdefectLocRelPk ? this.oldRecord.gdefectLocRelPk : 0;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DEFECT_LOCATION_TO_PROGRAM_REL_EXIST"), MESSAGE_DIALOG_BOX.OK);
                    if (recordsToSave[i].gdefectLocRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
                }
                params.defectLocation = lodash.get(this.domain, 'currentSelectedRecord.defectLocation');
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

    saveDefectLocationToDefectRel(recordsToSave: DefectCodeToSave[]) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: DefectLocationDefectRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.defectLocationToDefectRelationDefectCodeService.saveDefectLocationToDefectCode(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DEFECT_CODE, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gdefectLocRelPk != 0) {
                            this.loadDefectCodeRelData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    }
                    if (!this.multiSelectDefectCodeFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.multiSelectDefectCodeFindForm = false;
                    this.defectLocationToDefectRelationGridData = lodash.get(data, 'defectLocationDefectData', []);
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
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

    openGridDefectCodeFindForm(index) {
        this.defectGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && this.defectGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.defectLocationToDefectRelationGridData);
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
            this.saveDefectLocationToDefectRel(data);
        } else {
            this.defectGridkey.defectCode = data[0].defectCode;
            this.defectGridkey.defLongDesc = data[0].defLongDesc;
            this.defectGridkey.whoModified = this.userData.loginId;
            this.defectGridkey.dateModified = this.getCurrentDate();
            this.defectGridkey.businessUnit = this.userData.businessUnit;
            this.defectGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    loadDefectCodeRelData() {
        this.fetchDefectLocationToDefectRelationDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
                this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshDefectCodeRelDataGrid() {
        this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
        if (this.defectLocationToDefectRelationGridData && this.defectLocationToDefectRelationGridData.length > 0) {
            this.selectedRelation = this.defectLocationToDefectRelationGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    // recordChanged(record: any) {
    //     this.record = record;
    //     this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    // }
}
