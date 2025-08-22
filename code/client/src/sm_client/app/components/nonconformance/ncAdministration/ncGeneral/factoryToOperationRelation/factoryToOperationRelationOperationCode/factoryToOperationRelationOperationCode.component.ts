// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FactoryToOperationRelationOperationCodeService } from './factoryToOperationRelationOperationCode.service';
import { FactoryToOperationRelationDomain } from '../factoryToOperationRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryOperationRelDTO } from 'src/sm_client/app/common/dataservice/dto/factoryOperationRelDTO.model';
import { FactoryOperationRelDeleteRequest } from 'src/sm_client/app/common/dataservice/dto/factoryOperationRelDeleteRequest.model';
import { FactoryOperationRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryOperationRelSaveRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'factory-to-operation-relation-operation-code',
    templateUrl: './factoryToOperationRelationOperationCode.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})
export class FactoryToOperationRelationOperationCode extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    factoryToOperationRelationOperationCodeService: FactoryToOperationRelationOperationCodeService;
    angularDataService: AngularDataService;
    domain: FactoryToOperationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newFactoryToOperationRelationRecord: FactoryOperationRelDTO;
    record: any;
    vari: any[];
    readOnly: boolean;

    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<FactoryOperationRelDTO>;
    gridListHelper: GridHelper;
    factoryToOperationRelationGridData: FactoryOperationRelDTO[];
    gridDataCopyBeforeInserting: FactoryOperationRelDTO[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectOperationFindForm: boolean;
    multiSelectProgramFindForm: boolean;
    oldRecord: FactoryOperationRelDTO;
    selectedRelation: FactoryOperationRelDTO;
    selectedRelationCopy: FactoryOperationRelDTO;
    selectedRelationIndex: number;
    defectGridkey: any;
    newRec: number;
    OperationGridkey: any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(OperationFindFormComponent) operationFindForm: OperationFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(factoryToOperationRelationOperationCodeService: FactoryToOperationRelationOperationCodeService, angularDataService: AngularDataService,
        factoryToOperationRelationDomain: FactoryToOperationRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("factoryToOperationRelationFormView", angularDataService, navigationService, factoryToOperationRelationDomain, tipSharedService);

        this.factoryToOperationRelationOperationCodeService = factoryToOperationRelationOperationCodeService;
        this.domain = factoryToOperationRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_CODE_REL_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_CODE_REL_GRID_GENERIC_NAME;
        this.factoryToOperationRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectOperationFindForm = false;
        this.oldRecord = {};
        this.newRec = 0;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadFactoryToOperationData();
            this.refreshOperationCodeRelDataGrid();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer, 
            this.gridListGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    addOperationCodeRelation() {
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            origBusinessUnit:       this.userData.businessUnit,
            businessUnit:           this.userData.businessUnit,
            gfactoryOperationRelPk: 0,
        };
        this.factoryToOperationRelationGridData.push(params);
        this.selectedRelationIndex = this.factoryToOperationRelationGridData.length - 1;
        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteOperationCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        })
    }

    deleteRelation() {
        let params : FactoryOperationRelDeleteRequest = {
            gfactoryOperationRelPk: this.selectedRelation.gfactoryOperationRelPk,
            factoryCode:            this.domain.currentSelectedRecord.factoryCode,
            businessUnit:           this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            queryLbu:               this.domain.queryData.usingChildren,
        };
        this.factoryToOperationRelationOperationCodeService.deleteFactoryToOperationCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.factoryToOperationRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.factoryToOperationRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                    }
                    this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                }
                this.factoryToOperationRelationGridData = data.factoryOperationData;
                this.dataGrid.getGridInstance().refresh();            
            }
        });
    }

    selectOperationFind(data) {
        if (this.multiSelectOperationFindForm) {
            this.saveFactoryToOperationRel(data);
        } else {
            this.OperationGridkey.operationCode = data[0].operationCode;
            this.OperationGridkey.operationDesc = data[0].operationDesc;
            this.OperationGridkey.whoModified = this.userData.loginId;
            this.OperationGridkey.dateModified = this.getCurrentDate();
            this.OperationGridkey.businessUnit = this.userData.businessUnit;
            this.OperationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
        }
    }

    saveOperationDataRelation() {
        let data = [];
        let param = {
            "gfactoryOperationRelPk": this.selectedRelation.gfactoryOperationRelPk,
            "operationCode":          this.selectedRelation.operationCode ? this.selectedRelation.operationCode.toUpperCase() : null,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectOperationFindForm) {
            this.saveFactoryToOperationRel(data);
        }
    }

    saveFactoryToOperationRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params : FactoryOperationRelSaveRequestDTO = {
            gFactoryOperationRel: [],
            factoryCode:          null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].operationCode) {
                exists = false;
                for (var j = 0; j < this.factoryToOperationRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectOperationFindForm && this.gridDataCopyBeforeInserting[j].operationCode && (this.gridDataCopyBeforeInserting[j].operationCode == data[i].operationCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectOperationFindForm && this.factoryToOperationRelationGridData[j].operationCode == data[i].operationCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var FactoryOperationRel = {
                        gfactoryOperationRelPk: data[i].gfactoryOperationRelPk ? data[i].gfactoryOperationRelPk : 0,
                        factoryCode:            this.domain.currentSelectedRecord.factoryCode,
                        operationCode:          data[i].operationCode,
                        whoModified:            this.userData.loginId,
                        dateModified:           this.getCurrentDate(),
                        businessUnit:           this.userData.businessUnit,
                        origBusinessUnit:       data[i].businessUnit,
                    };
                    params.gFactoryOperationRel.push(FactoryOperationRel);
                    // params.oldRecordKey = this.oldRecord.gfactoryOperationRelPk ? this.oldRecord.gfactoryOperationRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_OPERATION_REL_EXIST;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                    this.multiSelectOperationFindForm = false;
                    break;
                }
                params.factoryCode = this.domain.currentSelectedRecord.factoryCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_OPERATION_CODE;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.factoryToOperationRelationOperationCodeService.saveFactoryToOperationCode(params).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_OPERATION_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_OPERATION_CODE;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gfactoryOperationRelPk != 0) {
                            this.loadFactoryToOperationData();
                            this.clearFlags()
                        }
                    } else {
                        this.warningMessage = result.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.clearFlags();
                    this.factoryToOperationRelationGridData = result.factoryOperationData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    refreshOperationCodeRelDataGrid() {
        this.factoryToOperationRelationGridData = this.domain.factoryOperationData;
            if (this.factoryToOperationRelationGridData && this.factoryToOperationRelationGridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
            this.setRelationEditedFlagValue(false);
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.factoryToOperationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToOperationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToOperationRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.setRelationEditedFlagValue(false);
    }

    setDefaultValuesForOperationFindForm() {
        this.operationFindForm.setAppliesToValue("APPLIES_TO_IP", undefined);
        this.operationFindForm.setAppliesToValue("APPLIES_TO_ROUTING", undefined);
        this.operationFindForm.setAppliesToValue("APPLIES_TO_TC", false);
        this.operationFindForm.setAppliesToValue("APPLIES_TO_NC", true);
        this.operationFindForm.setAppliesToValue("APPLIES_TO_MFG", undefined);
    }

    openGridOperationFindForm(index) {
        this.dataGrid.getGridInstance();
        this.OperationGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.factoryToOperationRelationGridData);
        this.oldRecord = this.OperationGridkey;

        this.multiSelectOperationFindForm = false;
        this.setDefaultValuesForOperationFindForm();
        this.operationFindForm.showFindForm(this.multiSelectOperationFindForm);
    }

    openOperationFindForm() {
        this.multiSelectOperationFindForm = true;
        this.setDefaultValuesForOperationFindForm();
        this.operationFindForm.showFindForm(this.multiSelectOperationFindForm);
    }

    loadGridConfigAndData () {
        this.gridListConfig = this.getListGridConfigs(); //SHOW FIND FORM
        this.loadFactoryToOperationData();
    }

    loadFactoryToOperationData() {
        let params : FactoryListRequestDTO = {
            businessUnit: this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            factoryCode:  this.domain.currentSelectedRecord.factoryCode,
            queryLbu:     this.domain.queryData.usingChildren,
        };
        this.factoryToOperationRelationOperationCodeService.getFactoryOperationData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('factoryOperationData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                } else {
                    if (data.factoryOperationData.length > 0) {
                        this.domain.factoryOperationData = data.factoryOperationData;
                    } else {
                        this.domain.factoryOperationData = [];
                    }
                    this.factoryToOperationRelationGridData = this.domain.factoryOperationData;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.factoryToOperationRelationOperationCodeService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.factoryToOperationRelationGridData || this.factoryToOperationRelationGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.newRec]);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.readOnly || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("operationCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.domain.recordEdited == false) {
                this.selectedRelationIndex = this.factoryToOperationRelationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.readOnly) {
                this.disableDeleteButton = true;
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("operationCode", "allowEditing", true);
            }
            if (this.domain.recordEdited == false) {
                this.newRec = this.factoryToOperationRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            }
            if(!this.relationDataEdited) {
                this.selectedRelationCopy = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = this.factoryToOperationRelationGridData.indexOf(e.data);
            if (this.domain.recordEdited == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
            this.oldRecord.gfactoryOperationRelPk = e.data.gfactoryOperationRelPk;
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.factoryToOperationRelationGridData);
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'operationCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.operationCode) {
        //                     container.append(`${options.data.operationCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.readOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridOperationFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     // .dxTextBox({
        //                     //     "value":     options.data.operationCode,
        //                     //     "inputAttr": {
        //                     //         'style': "text-transform: uppercase"
        //                     //     },
        //                     //     "onValueChanged": (e) => {
        //                     //         options.setValue(e.value ? e.value.toUpperCase() : '');
        //                     //         this.setRelationEditedFlagValue(true);
        //                     //     }
        //                     // });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.readOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridOperationFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //             col.validationRules = [
        //                 {
        //                     "type":    "required",
        //                     "message": this.vari[0].ENTER_VALID_OPERATION_CODE
        //                 },
        //             ];
        //         }
        //     });
        // };

        // gridConfig.onEditorPreparing = (e) => {
        //     $log.info('onEditorPreparing', e);

        //     // if (e.dataField == "operationCode") {
        //     //     e.editorOptions.onValueChanged = function (args) {
        //     //         $log.info('onValueChanged', args);
        //     //         e.row.data.operationCode = args.value;
        //     //         this.setRelationEditedFlagValue(true);
        //     //     };
        //     // }
        // };

        return gridConfig;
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

    onOperationCodeValueChanged(e: ValueChangedEvent, options) {
        options.data.operationCode = lodash.toUpper(e.value);
        this.setRelationEditedFlagValue(true);
	}

    setRelationEditedFlagValue(isEdited: boolean) {
        this.relationDataEdited = isEdited;
        this.domain.recordEdited = isEdited;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.multiSelectOperationFindForm = false;
    }

    getCurrentDate() {
        let currentDate = new Date();
        let retDate = "";
        retDate = dateToFrmtDate(currentDate);
        return retDate;
    }
}
