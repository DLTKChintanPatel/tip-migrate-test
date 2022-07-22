import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { FactoryToDefectRelationDefectCodeService } from './factoryToDefectRelationDefectCode.service';
import { FactoryToDefectRelationDomain } from '../factoryToDefectRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { FactoryToDefectRelationCommonController } from '../factoryToDefectRelationCommon.controller';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../common/enums-angular';
import { GridComponent } from '../../../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils'; 
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FactoryToDefectRelationService } from '../factoryToDefectRelation.service';
import { DefectCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { GFctryDfctRel } from 'src/sm_client/app/common/dataservice/domain/gFctryDfctRel.model';
import { DefectFactoryRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelSaveRequestDTO.model';
import { DefectFactoryRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelDeleteRequestDTO.model';
import { DefectFactoryRelDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelDTO.model';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';

@Component({
    selector: 'factory-to-defect-relation-defect-code',
    templateUrl: './factoryToDefectRelationDefectCode.html'
})
export class FactoryToDefectRelationDefectCode extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy {
    factoryToDefectRelationDefectCodeService: FactoryToDefectRelationDefectCodeService;
    dataService: DataService;
    domain: FactoryToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    multiSelectDefectCodeFindForm: boolean;
    relationDataEdited: boolean;
    factoryToDefectCodeRelGridConfig: TipGridConfig<DefectFactoryRelDTO>;
    factoryToDefectCodeRelGridHelper: GridHelper;
    selectedRelation: DefectFactoryRelDTO;
    selectedRelationCopy: DefectFactoryRelDTO;
    factoryToDefectRelationGridData: DefectFactoryRelDTO[];
    originalFactoryToDefectRelGridData: DefectFactoryRelDTO[];
    oldRecord: DefectFactoryRelDTO;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    selectedRelationIndex: number;
    defectCodeGridkey: DefectFactoryRelDTO;
    @ViewChild(DefectCodeFindFormComponent) defectCodeFindFormComponent : DefectCodeFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    factoryToDefectCodeRelGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    factoryToDefectCodeRelGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    constructor(factoryToDefectRelationDefectCodeService: FactoryToDefectRelationDefectCodeService, dataService: DataService,
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService, factoryToDefectRelationService: FactoryToDefectRelationService) {
        super("factoryToDefectRelationDefectCode", factoryToDefectRelationService, dataService, messageDialogBoxService, 
            uiRouter, factoryToDefectRelationDomain, tipSharedService);

        this.factoryToDefectRelationDefectCodeService = factoryToDefectRelationDefectCodeService;
        this.domain = factoryToDefectRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.multiSelectDefectCodeFindForm = false;
        this.relationDataEdited = false;
        this.factoryToDefectRelationGridData = [];
        this.originalFactoryToDefectRelGridData = [];
        this.oldRecord = {} as DefectFactoryRelDTO;
        
        this.factoryToDefectCodeRelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_CODE_RELATION_GRID_CONTAINER;
        this.factoryToDefectCodeRelGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_CODE_RELATION_GRID_GENERIC_NAME;        
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.selectedRelation = null;
        this.defectCodeGridkey = null;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FACTORY_CHANGED", () => {
            this.refreshFactoryToDefectRelationGrid(); 
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.factoryToDefectCodeRelGridHelper = new GridHelper(this.dataService, this.factoryToDefectCodeRelGridContainer, 
                this.factoryToDefectCodeRelGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData () {
        this.factoryToDefectCodeRelGridConfig = this.getListGridConfigs();
        this.loadFactoryToDefectRelationData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.factoryToDefectCodeRelGridContainer);
        gridConfig.columns = this.factoryToDefectRelationDefectCodeService.getListGridColumns(this.vari[0]);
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
        gridConfig.onContentReady = (e) => {
            let dataGrid = this.dataGrid.getGridInstance();
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.factoryToDefectRelationGridData || this.factoryToDefectRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.domain.viewOnly || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);

                if ((this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.viewOnly) {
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
            var index = this.factoryToDefectRelationGridData.indexOf(e.data);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.oldRecord.gfctryDfctRelPk = e.data.gfctryDfctRelPk;
                this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.factoryToDefectRelationGridData);
            }
        };
        return gridConfig;
    }

    addDefectCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: DefectFactoryRelDTO = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "gfctryDfctRelPk":  0
        };
        this.factoryToDefectRelationGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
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
        let params: DefectFactoryRelDeleteRequestDTO = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "factoryCode":     this.domain.currentSelectedRecord.factoryCode,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren,
        };
        this.factoryToDefectRelationDefectCodeService.deleteFactoryToDefectCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.factoryToDefectRelationGridData = lodash.get(data, 'factoryDefectData', []) as DefectFactoryRelDTO[];
                this.domain.currentDefectCodeData = lodash.get(data, 'factoryDefectData', []);
                this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {} as DefectFactoryRelDTO;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data: DefectFactoryRelDTO[] = [];
        let param: DefectFactoryRelDTO = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk ? this.selectedRelation.gfctryDfctRelPk : 0,
            "defectCode":      this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveFactoryToDefectRelation(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.factoryToDefectRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.factoryToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.factoryToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    isNewDefectCodeAlreadyExists(newDefectCode: string) {
        let exists = false;
        for (let j = 0; j < this.factoryToDefectRelationGridData.length; j++) {
            exists = this.multiSelectDefectCodeFindForm ? this.factoryToDefectRelationGridData[j].defectCode == newDefectCode 
                : this.originalFactoryToDefectRelGridData[j].defectCode == newDefectCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: DefectFactoryRelDTO[]) {
        let params: DefectFactoryRelSaveRequestDTO = {
            gFctryDfctRel: [],
            factoryCode:   null
        };
        let exists = false;
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].defectCode) {
                exists = this.isNewDefectCodeAlreadyExists(recordsToSave[i].defectCode);
                if (!exists) {
                    var FactoryDefectRel: GFctryDfctRel = {
                        gfctryDfctRelPk:  recordsToSave[i].gfctryDfctRelPk ? recordsToSave[i].gfctryDfctRelPk : 0,
                        factoryCode:      this.domain.currentSelectedRecord.factoryCode,
                        defectCode:       recordsToSave[i].defectCode,
                        whoModified:      this.userData.loginId,
                        dateModified:     this.getCurrentDate(),
                        businessUnit:     this.userData.businessUnit,
                        origBusinessUnit: recordsToSave[i].businessUnit,
                    };
                    params.gFctryDfctRel.push(FactoryDefectRel);
                    params.oldRecordKey = this.oldRecord.gfctryDfctRelPk ? this.oldRecord.gfctryDfctRelPk : 0;
                } else {
                    let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_FACTORY_TO_DEFECT_REL_EXIST);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    if (this.relationNewRecord) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
                }
                params.factoryCode = lodash.get(this.domain, 'currentSelectedRecord.factoryCode');
            } else {
                exists = true;
                let warningMessage = this.getVariMessage(this.vari[0].ENTER_VALID_DEFECT_CODE);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                this.setParamOnError();
            }
        }
        return {
            exists: exists,
            params: params,
        }
    }

    saveFactoryToDefectRelation(recordsToSave: DefectFactoryRelDTO[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: DefectFactoryRelSaveRequestDTO = requestParams.params;
        let exists = requestParams.exists;
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.factoryToDefectRelationDefectCodeService.saveFactoryToDefectCode(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gfctryDfctRelPk != 0) {
                            this.loadFactoryToDefectRelationData();
                        }
                    } else {
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                    if (!this.multiSelectDefectCodeFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.multiSelectDefectCodeFindForm = false;
                    this.factoryToDefectRelationGridData = lodash.get(data, 'factoryDefectData', []) as DefectFactoryRelDTO[];
                    this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {} as DefectFactoryRelDTO;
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
        this.relationDataEdited = true;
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

    openDefectCodeFindForm(index?: number) {
        this.multiSelectDefectCodeFindForm = true;
        if (index) {
            this.defectCodeGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
            if (this.relationDataEdited && this.defectCodeGridkey != this.selectedRelation) {
                return;
            }
            this.originalFactoryToDefectRelGridData = lodash.cloneDeep(this.factoryToDefectRelationGridData);
            this.oldRecord = this.defectCodeGridkey;
            this.multiSelectDefectCodeFindForm = false;
        }
        
        let findFormParams = {
            moduleType: "NC"
        };
        this.defectCodeFindFormComponent.showFindForm(this.multiSelectDefectCodeFindForm, findFormParams);
    }

    defectCodeFindFormGridClickOK(rows: GDefectCodes[]) {
        if (this.multiSelectDefectCodeFindForm) {
            this.saveFactoryToDefectRelation(rows);
        } else {
            this.defectCodeGridkey.defectCode = rows[0].defectCode;
            this.defectCodeGridkey.defLongDesc = rows[0].defLongDesc;
            this.defectCodeGridkey.whoModified = this.userData.loginId;
            this.defectCodeGridkey.dateModified = this.getCurrentDate();
            this.defectCodeGridkey.businessUnit = this.userData.businessUnit;
            this.defectCodeGridkey.origBusinessUnit = rows[0].businessUnit;
            this.relationDataEdited = true;
        }
    }

    loadFactoryToDefectRelationData() {
        this.fetchFactoryToDefectRelDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.factoryToDefectRelationGridData = this.domain.currentDefectCodeData;
                this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {};
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshFactoryToDefectRelationGrid() {
        this.factoryToDefectRelationGridData = this.domain.currentDefectCodeData;
        if (this.factoryToDefectRelationGridData && this.factoryToDefectRelationGridData.length > 0) {
            this.selectedRelation = this.factoryToDefectRelationGridData[0];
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
}
