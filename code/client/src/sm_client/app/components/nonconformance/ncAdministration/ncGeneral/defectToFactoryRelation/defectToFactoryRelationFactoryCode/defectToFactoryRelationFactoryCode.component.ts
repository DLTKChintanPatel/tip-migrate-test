// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from '../../../../../../../app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectToFactoryRelationFactoryCodeService } from './defectToFactoryRelationFactoryCode.service';
import { DefectToFactoryRelationDomain } from '../defectToFactoryRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from '../../../../../../../app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../../../../app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DefectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectListRequestDTO.model';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import * as lodash from 'lodash';
import { DefectToFactoryRelationCommonController } from '../defectToFactoryRelationCommon.controller';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NcGeneralDefectDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralDefectDataDTO.model';
import { DefectFactoryRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelDeleteRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'defect-to-factory-relation-factory-code',
    templateUrl: './defectToFactoryRelationFactoryCode.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class DefectToFactoryRelationFactoryCode extends DefectToFactoryRelationCommonController implements OnInit, OnDestroy {
    defectToFactoryRelationFactoryCodeService: DefectToFactoryRelationFactoryCodeService;
    angularDataService: AngularDataService;
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    defectToFactoryRelationFactoryCodeGridContainer: string;
    defectToFactoryRelationFactoryCodeGridGenericName: string;
    defectToFactoryRelationFactoryCodeGridConfig: TipGridConfig<DefectListRequestDTO>;
    defectToFactoryRelationFactoryCodeGridHelper: GridHelper;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent:FactoryFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    disableDeleteButton: boolean;
    defectToFactoryRelationGridData: NcGeneralDefectDataDTO[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    selectedRelation: NcGeneralDefectDataDTO;
    newRec: number;
    multiSelectFactoryFindForm: boolean;
    LocationGridkey: NcGeneralDefectDataDTO;
    oldRecord: NcGeneralDefectDataDTO;
    selectedRelationCopy: NcGeneralDefectDataDTO;
    multiSelectProgramFindForm: boolean;

    constructor(defectToFactoryRelationFactoryCodeService: DefectToFactoryRelationFactoryCodeService, angularDataService: AngularDataService,
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectToFactoryRelationFactoryCode",defectToFactoryRelationFactoryCodeService, angularDataService, messageDialogBoxService,navigationService, defectToFactoryRelationDomain, tipSharedService);

        this.defectToFactoryRelationFactoryCodeService = defectToFactoryRelationFactoryCodeService;
        this.domain = defectToFactoryRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.defectToFactoryRelationFactoryCodeGridContainer = 'defectToFactoryRelationFactoryCodeGridContainer';
        this.defectToFactoryRelationFactoryCodeGridGenericName = 'defectToFactoryRelationFactoryCodeGridGenericName';
    }

    ngOnInit(): void {
        super.onInit();
        this.defectToFactoryRelationGridData = [];
        this.oldRecord = {};

        if (this.domain.defectFactoryData && this.domain.defectFactoryData.length > 0
                && this.domain.defectFactoryData[0].defectCode == this.domain.currentSelectedRecord.defectCode) {
            this.defectToFactoryRelationGridData = this.domain.defectFactoryData;
        } else if (this.domain.currentSelectedRecord) {
            this.loadDefectToFactoryData();
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFactoryFindForm = false;
        this.newRec = 0;
        this.subscribeToEventQueueService(this.domain, "DEFECT_CODE_CHANGED", () => {
            this.defectToFactoryRelationGridData = this.domain.defectFactoryData;
            if (this.defectToFactoryRelationGridData && this.defectToFactoryRelationGridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
            this.domain.recordEdited = false;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.defectToFactoryRelationFactoryCodeGridConfig = this.getListGridConfigs();
        this.defectToFactoryRelationFactoryCodeGridHelper = new GridHelper(this.angularDataService, this.defectToFactoryRelationFactoryCodeGridContainer, 
                this.defectToFactoryRelationFactoryCodeGridGenericName, this.dataGrid.getGridInstance());
        this.loadDefectToFactoryData();
    }

    cleanup(eventType, transitionInfo?) {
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

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.domain.currentSelectedRecord = record;
        this.loadDefectToFactoryData();
    }

    loadDefectToFactoryData() {
        let params :DefectListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "defectCode":   this.domain.currentSelectedRecord.defectCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.defectToFactoryRelationFactoryCodeService.getDefectFactoryData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('defectFactoryData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.defectFactoryData) {
                        this.domain.defectFactoryData = data.defectFactoryData;
                    } else {
                        this.domain.defectFactoryData = [];
                    }
                    this.defectToFactoryRelationGridData = this.domain.defectFactoryData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    addFactoryCodeRelation() {
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params : NcGeneralDefectDataDTO = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "gfctryDfctRelPk":  0
        };
        this.defectToFactoryRelationGridData.push(params);
        this.selectedRelationIndex = this.defectToFactoryRelationGridData.length - 1;
        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteFactoryCodeRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
        .then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params : DefectFactoryRelDeleteRequestDTO = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "defectCode":      this.domain.currentSelectedRecord.defectCode,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren,
        };
        this.defectToFactoryRelationFactoryCodeService.deleteDefectToFactoryCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.defectToFactoryRelationGridData = data.defectFactoryData;
                this.dataGrid.getGridInstance().refresh();
                this.updateSelectedRelation();
            }
        });
    }

    updateSelectedRelation() {
        if (this.defectToFactoryRelationGridData.length > 0) {
            if (this.selectedRelationIndex == 0) {
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
            } else {
                this.selectedRelationIndex--;
                this.newRec = this.selectedRelationIndex;
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
            }
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.selectedRelation], false);
        }
    }

    saveLocationDataRelation() {
        let data = [];
        let param : NcGeneralDefectDataDTO = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "factoryCode":     this.selectedRelation.factoryCode ? this.selectedRelation.factoryCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        }
    }

    onFactoryCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.factoryCode = lodash.toUpper(e.value);
        this.domain.recordEdited = true;
	}

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.defectToFactoryRelationGridData.splice(this.selectedRelationIndex, 1);
            this.updateSelectedRelation();
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.defectToFactoryRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelationCopy);
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.defectToFactoryRelationFactoryCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.defectToFactoryRelationFactoryCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.defectToFactoryRelationGridData || this.defectToFactoryRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
                this.selectedRelationIndex = this.newRec;
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.domain.recordEdited == false) {
                this.selectedRelationIndex = this.defectToFactoryRelationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                this.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
            if (this.domain.recordEdited == false) {
                this.newRec = this.defectToFactoryRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            } 
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = this.defectToFactoryRelationGridData.indexOf(e.data);
            if (this.domain.recordEdited == true) {
                if(index != this.selectedRelationIndex){
                    e.cancel = true;
                }
            } else {
                this.oldRecord.gfctryDfctRelPk = e.data.gfctryDfctRelPk;
                this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
            }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridFactoryFindForm(index?: number) {
        if(this.domain.recordEdited == true && index != this.selectedRelationIndex){
            return;
        }
        let datagrid = this.dataGrid.getGridInstance();
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.oldRecord = this.LocationGridkey;

        let moduleType = "NC";

        this.multiSelectFactoryFindForm = false;
        this.factoryFindFormComponent.showFindForm(moduleType,this.multiSelectFactoryFindForm);
    }

    openFactoryFindForm() {
        let moduleType = "NC";
        this.multiSelectFactoryFindForm = true;
        this.factoryFindFormComponent.showFindForm(moduleType,this.multiSelectFactoryFindForm);
    }

    factoryFindFormGridClickOK(data: FactoryFindFormEvent) {
        if (this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        } else {
            this.LocationGridkey.factoryCode = data[0].factoryCode;
            this.LocationGridkey.factoryDesc = data[0].factoryDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = null;
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
        }
    }
    //Find Form End

    saveDefectToFactoryRel(data: NcGeneralDefectDataDTO) {
        this.newRec = this.selectedRelationIndex;

        let params : NcGeneralDefectDataDTO = {
            "gFctryDfctRel": [],
            "defectCode":    null
        };
        let exists = this.checkEmptyFactoryCodeExists(data, params);

        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.defectToFactoryRelationFactoryCodeService.saveDefectToFactoryCode(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_FACTORY_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gfctryDfctRelPk != 0) {
                            this.loadDefectToFactoryData();
                            this.clearFlags();
                        }
                    } else {
                        this.warningMessage = result.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if(this.multiSelectFactoryFindForm){
                            this.clearFlags();
                        }
                    }
                } else {
                    this.clearFlags();
                    this.defectToFactoryRelationGridData = result.defectFactoryData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }
    checkEmptyFactoryCodeExists(data: NcGeneralDefectDataDTO, params: NcGeneralDefectDataDTO) {
        for (var i = 0; i < data.length; i++) {
            if (data[i].factoryCode) {
                let defectFactoryRel = {
                    "gfctryDfctRelPk":  data[i].gfctryDfctRelPk ? data[i].gfctryDfctRelPk : 0,
                    "defectCode":       this.domain.currentSelectedRecord.defectCode,
                    "factoryCode":      data[i].factoryCode,
                    "whoModified":      this.userData.loginId,
                    "dateModified":     null,
                    "businessUnit":     this.userData.businessUnit,
                    "origBusinessUnit": data[i].businessUnit,
                };
                params.gFctryDfctRel.push(defectFactoryRel);
                params.oldRecordKey = this.oldRecord.gfctryDfctRelPk ? this.oldRecord.gfctryDfctRelPk : 0;
                params.defectCode = this.domain.currentSelectedRecord.defectCode;
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return true;
            }
        }

        return false;
    }
    
    clearFlags() {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.multiSelectFactoryFindForm = false;
    }
}
