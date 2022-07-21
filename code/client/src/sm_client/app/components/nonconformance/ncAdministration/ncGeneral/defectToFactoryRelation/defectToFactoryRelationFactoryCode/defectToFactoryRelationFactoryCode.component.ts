// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from '../../../../../../../app/sharedTools/tipSharedService.service';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DefectToFactoryRelationFactoryCodeService } from './defectToFactoryRelationFactoryCode.service';
import { DefectToFactoryRelationDomain } from '../defectToFactoryRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from '../../../../../../../app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../../../../app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DefectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectListRequestDTO.model';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { getGridInstance, GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DefectToFactoryRelationCommonController } from '../defectToFactoryRelationCommon.controller';
import { ValueChangedEvent } from 'devextreme/ui/text_box';

@Component({
    selector: 'defect-to-factory-relation-factory-code',
    templateUrl: './defectToFactoryRelationFactoryCode.html'
})
export class DefectToFactoryRelationFactoryCode extends DefectToFactoryRelationCommonController implements OnInit, OnDestroy {
    defectToFactoryRelationFactoryCodeService: DefectToFactoryRelationFactoryCodeService;
    dataService: DataService;
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newDefectToFactoryRelationRecord: any;
    record: any;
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
    defectToFactoryRelationGridData: any[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    selectedRelation: any;
    newRec: number;
    multiSelectFactoryFindForm: boolean;
    LocationGridkey: any;
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    selectedRelationCopy: any;
    multiSelectProgramFindForm: any;
    continueModel: any[];

    constructor(defectToFactoryRelationFactoryCodeService: DefectToFactoryRelationFactoryCodeService, dataService: DataService,
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("defectToFactoryRelationFactoryCode",defectToFactoryRelationFactoryCodeService, dataService, messageDialogBoxService,uiRouter, defectToFactoryRelationDomain, tipSharedService);

        this.defectToFactoryRelationFactoryCodeService = defectToFactoryRelationFactoryCodeService;
        this.domain = defectToFactoryRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.defectToFactoryRelationFactoryCodeGridContainer = 'defectToFactoryRelationFactoryCodeGridContainer';
        this.defectToFactoryRelationFactoryCodeGridGenericName = 'defectToFactoryRelationFactoryCodeGridGenericName';
    }

    ngOnInit(): void {
        super.onInit();
        this.defectToFactoryRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.defectToFactoryRelationFactoryCodeGridConfig = this.getListGridConfigs();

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
        this.continueModel = [];

        var self = this;
        this.subscribeToEventQueueService(this.domain, "DEFECT_CODE_CHANGED", () => {
            self.defectToFactoryRelationGridData = self.domain.defectFactoryData;
            if (self.defectToFactoryRelationGridData && self.defectToFactoryRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.domain.recordEdited = false;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.defectToFactoryRelationFactoryCodeGridHelper = new GridHelper(this.dataService, this.defectToFactoryRelationFactoryCodeGridContainer, 
                this.defectToFactoryRelationFactoryCodeGridGenericName, this.dataGrid.getGridInstance());
        this.loadDefectToFactoryData();
    }

    // validationCheck() {
    //     // Add your validations here
    //     return false;
    // }

    // saveData() {
    //     if (this.validationCheck()) {
    //         return;
    //     }
    //     // Add your save data logic here

    //     // use following methods to update/push data in grid and change record after saving
    //     // record is the record which has been just saved
    //     this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
    //     this.codeMaintenanceFormViewComponent.changeRecordTo(record);
    //     this.domain.clearFlags();
    // }


    // /**
    // * The method that is used to filter the record which has been just saved from the grid lists.
    // * @param  record  the record which has been just saved
    // * @param  item  each item in gridList
    // * example for country code commented.
    // */
    // filterBy(record, item) {
    //     // return item.countryCode == record.countryCode;
    // }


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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.getDefectData(record,null);
    }



    loadDefectToFactoryData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "defectCode":   this.domain.currentSelectedRecord.defectCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.defectToFactoryRelationFactoryCodeService.getDefectFactoryData(params)
            .subscribe(data => {
                $log.info('defectFactoryData: ', data);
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
                    //getGridInstance(this.defectToFactoryRelationFactoryCodeGridContainer).refresh();
                }
            });
    }

    addFactoryCodeRelation() {
        var self = this;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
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

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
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
                this.defectToFactoryRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.defectToFactoryRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.defectToFactoryRelationGridData = data.defectFactoryData;
                getGridInstance(this.defectToFactoryRelationFactoryCodeGridContainer).refresh();
            }
        });
    }

    saveLocationDataRelation() {
        let data = [];
        let param = {
            "gfctryDfctRelPk": 0,
            "factoryCode":     this.selectedRelation.factoryCode ? this.selectedRelation.factoryCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        }
    }

    onfactoryCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.factoryCode = lodash.toUpper(e.value);
	}

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.defectToFactoryRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.defectToFactoryRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.defectToFactoryRelationFactoryCodeGridContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.defectToFactoryRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.defectToFactoryRelationFactoryCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.defectToFactoryRelationFactoryCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.defectToFactoryRelationGridData || this.defectToFactoryRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.isViewOnly() || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.recordEdited == false) {
                self.selectedRelationIndex = self.defectToFactoryRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.isViewOnly()) {
                self.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
            if (self.domain.recordEdited == false) {
                self.newRec = self.defectToFactoryRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.defectToFactoryRelationGridData.indexOf(e.data);
            if (self.domain.recordEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gfctryDfctRelPk = e.data.gfctryDfctRelPk;
            self.gridDataCopyBeforeInserting = lodash.cloneDeep(self.defectToFactoryRelationGridData);
        };

        //let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'factoryCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.factoryCode) {
        //                     container.append(`${options.data.factoryCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isViewOnly()) {
        //                     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridFactoryFindForm(${options.rowIndex})"></i>`)(self.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.factoryCode,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             self.domain.recordEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isViewOnly()) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridFactoryFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.scope));
        //                 }
        //             };
        //             col.validationRules = [
        //                 {
        //                     "type":    "required",
        //                     "message": self.vari[0].ENTER_VALID_FACTORY_CODE
        //                 },
        //             ];
        //         }
        //     });
        // };

        // gridConfig.onEditorPreparing = (e) => {
        //     $log.info('onEditorPreparing', e);

        //     // if (e.dataField == "factoryCode") {
        //     //     e.editorOptions.onValueChanged = function (args) {
        //     //         $log.info('onValueChanged', args);
        //     //         e.row.data.factoryCode = args.value;
        //     //         self.domain.recordEdited = true;
        //     //     };
        //     // }
        // };

        return gridConfig;
    }

    //Find Form Start
    openGridFactoryFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.defectToFactoryRelationGridData);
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

    factoryFindFormGridClickOK(data) {
        if (this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        } else {
            this.LocationGridkey.factoryCode = data[0].factoryCode;
            this.LocationGridkey.factoryDesc = data[0].factoryDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveDefectToFactoryRel(data) {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params : any= {
            "gFctryDfctRel": [],
            "defectCode":    null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].factoryCode) {
                exists = false;
                for (var j = 0; j < this.defectToFactoryRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFactoryFindForm && this.gridDataCopyBeforeInserting[j].factoryCode && (this.gridDataCopyBeforeInserting[j].factoryCode == data[i].factoryCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFactoryFindForm && this.defectToFactoryRelationGridData[j].factoryCode == data[i].factoryCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var DefectFactoryRel = {
                        "gfctryDfctRelPk":  0,
                        "defectCode":       this.domain.currentSelectedRecord.defectCode,
                        "factoryCode":      data[i].factoryCode,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gFctryDfctRel.push(DefectFactoryRel);
                    params.oldRecordKey = this.oldRecord.gfctryDfctRelPk ? this.oldRecord.gfctryDfctRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_DEFECT_TO_FACTORY_REL_EXIST;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gfctryDfctRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFactoryFindForm = false;
                    }
                }
                params.defectCode = this.domain.currentSelectedRecord.defectCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                this.setParamOnError();
            }
        }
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
                        }
                    } else {
                        this.warningMessage = result.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectFactoryFindForm) {
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectFactoryFindForm = false;
                    }
                    this.defectToFactoryRelationGridData = result.defectFactoryData;
                    getGridInstance(this.defectToFactoryRelationFactoryCodeGridContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate;
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
    }
}
