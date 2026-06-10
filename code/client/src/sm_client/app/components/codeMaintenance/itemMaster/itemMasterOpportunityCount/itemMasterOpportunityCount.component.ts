import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, effect, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterOpportunityCountService} from "./itemMasterOpportunityCount.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {ProcessFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import {
    OperationFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import {LoginIdFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {
    GetPnToOpeationRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getPnToOpeationRelListRequestDTO.model";
import {GPnToOperation} from "src/sm_client/app/common/dataservice/domain/gPnToOperation.model";
import {
    CreateOrUpdateOpportunityCountRequestDTO
} from "src/sm_client/app/common/dataservice/dto/createOrUpdateOpportunityCountRequestDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {ValueChangedEvent} from "devextreme/ui/text_box";
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'item-master-opportunity-count',
    templateUrl: './itemMasterOpportunityCount.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        GridComponent,
        OperationFindFormComponent,
        ProcessFindFormComponent,
        LoginIdFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterOpportunityCount extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    itemMasterOpportunityCountService: ItemMasterOpportunityCountService;

    opportunityCountListGridContainer: string;
    opportunityCountListGenericName: string;
    gridHelper: GridHelper;
    opportunityCountListGridConfig: TipGridConfig<GPnToOperation>;
    itemMasterRecord: GetItemMasterQueryResponseObject;
    opportunityCountList: GPnToOperation[];
    orignalGridData: GPnToOperation[];
    selectedRelation: GPnToOperation;
    newRecIndex: number;
    selectedRelationIndex: number;
    gridDataKey: any;

    isScreenReadOnly: boolean;
    disableDeleteButton: boolean;
    isDataModified: boolean;
    dataLoading: boolean;
    gridCanEdit: boolean;
    focusId: string;
    oppertunityCountGridSetting: any

    locationCodeParams = {
        appliesTo: [],
        unsetAll: true
    };

    processCodeFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    processCodeFindFormRef = viewChild<ProcessFindFormComponent>(ProcessFindFormComponent);

    operationCodeFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationCodeFindFormRef = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormRef = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(itemMasterOpportunityCountService: ItemMasterOpportunityCountService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterOpportunityCount", itemMasterDomain, tipSharedService, router);
        this.itemMasterOpportunityCountService = itemMasterOpportunityCountService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            const processCodeForm = this.processCodeFindFormRef();
            if (processCodeForm) {
                this.processCodeFindForm.componentSetter(processCodeForm);
            }
        });

        effect(() => {
            const operationCodeForm = this.operationCodeFindFormRef();
            if (operationCodeForm) {
                this.operationCodeFindForm.componentSetter(operationCodeForm);
            }
        });

        effect(() => {
            const loginIdForm = this.loginIdFindFormRef();
            if (loginIdForm) {
                this.loginIdFindForm.componentSetter(loginIdForm);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        this.opportunityCountListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GRID_CONTAINER;
        this.opportunityCountListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GENERIC_NAME;
        this.opportunityCountList = [];
        this.newRecIndex = 0;
        this.isDataModified = false;
        this.disableDeleteButton = true;
        this.gridCanEdit = true;

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.selectedRelationIndex = 0;
            this.newRecIndex = 0;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.selectedRelationIndex = 0;
            this.newRecIndex = 0;
            this.loadDataOnScreen();
        });
        this.loadDataOnScreen();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.opportunityCountListGridContainer, this.opportunityCountListGenericName, this.dataGrid().getGridInstance());
        this.opportunityCountListGridConfig = this.listGetGridConfig();
    }

    loadDataOnScreen() : void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        if (!isObjectNullOrEmpty(this.itemMasterRecord)) {
            this.loadOpportunityCountData();
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() : void {
        this.isScreenReadOnly = false;
        this.gridCanEdit = true;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
            this.gridCanEdit = false;
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.gridCanEdit = false;
        }
    }

    loadOpportunityCountData() : void {
        let params: GetPnToOpeationRelListRequestDTO = {
            "businessUnit": this.itemMasterRecord.businessUnit,
            "partNumber": this.itemMasterRecord.partNumber
        };
        this.itemMasterOpportunityCountService.getOpportunityCountDataForItemMaster(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.opportunityCountList = data.pnToOperationList ? data.pnToOperationList : [];
                this.orignalGridData = lodash.cloneDeep(this.opportunityCountList);
            }
        });
    }

    listGetGridConfig() : TipGridConfig<GPnToOperation> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.opportunityCountListGridContainer);
        gridConfig.columns = this.itemMasterOpportunityCountService.getOpportunityCountListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.dataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && !this.newRecIndex) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.opportunityCountList[this.selectedRelationIndex];
                e.component.selectRowsByIndexes([0]);
            } else {
                e.component.selectRowsByIndexes([this.newRecIndex]);
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'opportunityCount') {
                this.columnValueChanged(e, "opportunityCount");
            }
            if (e.dataField == 'applyToDpm') {
                this.columnValueChanged(e, "applyToDpm");
            }
            if (e.dataField == 'processDefault') {
                this.columnValueChanged(e, "processDefault");
            }
            if (e.dataField == 'groupSize') {
                this.columnValueChanged(e, "groupSize");
            }
            if (e.dataField == 'calcFrequency') {
                this.columnValueChanged(e, "calcFrequency");
            }
            if (e.dataField == 'cpv') {
                this.columnValueChanged(e, "cpv");
            }
        };
        gridConfig.onEditingStart = (e) => {
            let index = this.opportunityCountList.indexOf(e.data);
            if ((this.isDataModified == true && index != this.selectedRelationIndex) || this.itemMasterRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            if (e.data && (e.data.businessUnit != this.userData.businessUnit || !e.data.isNew)) {
                this.disableDeleteButton = true;
                e.component.columnOption("processCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("processCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
            }
            if (this.isDataModified == false) {
                this.newRecIndex = this.opportunityCountList.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRecIndex]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (this.isDataModified == false) {
                let data = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    this.selectedRelationIndex = this.opportunityCountList.indexOf(data);
                } else {
                    this.selectedRelationIndex = this.opportunityCountList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (e.newData.processCode) {
                e.newData.processCode = e.newData.processCode ? e.newData.processCode.toUpperCase() : null;
            }
            if (e.newData.operationCode) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoved = (e) => {
            let defer = $.Deferred();
            this.deleteRow(e.data, defer, e);
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getOppertunityCountGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getOppertunityCountGridSetting() {
        return this.oppertunityCountGridSetting;
    }

    valueChangedWithUppercase(e: ValueChangedEvent, options: any): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.key.isModified = true;
        this.dataChanged();
    }

    valueChanged(e, options: any): void {
        options.key.emailTo = e;
        options.key.isModified = true;
        this.dataChanged();
    }

    columnValueChanged(e, fieldName) : void {
        e.editorOptions.onValueChanged = (args) => {
            e.row.data[fieldName] = args.value;
            e.row.data.isModified = true;
            this.dataChanged();
        };
    }

    dataChanged() : void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
        }
    }

    cancelChange() : void {
        this.opportunityCountList = lodash.cloneDeep(this.orignalGridData);
        this.dataGrid().getGridInstance().refresh();
        this.isDataModified = false;
    }

    addRow() : void {
        let row: GPnToOperation = {
            "gpnToOperationPk": 0,
            "processCode": "",
            "operationCode": "",
            "partNumber": this.itemMasterRecord.partNumber,
            "opportunityCount": null,
            "businessUnit": this.itemMasterRecord.businessUnit,
            "loginid": this.userData.loginId,
            "groupSize": null,
            "emailTo": "",
            "cpv": null,
            "calcFrequency": null,
            "processDefault": "F",
            "applyToDpm": "F",
            "isNew": true
        };
        this.opportunityCountList.push(row);
        this.selectedRelationIndex = this.opportunityCountList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.dataChanged();
    }

    deleteData(): void {
        let dataGrid = this.dataGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            rowKeys.forEach((row) => {
                let rIndex = dataGrid.getRowIndexByKey(row);
                dataGrid.deleteRow(rIndex);
            });
        }
    }

    saveData(): void {
        let error = false;
        for (let i = 0; i < this.opportunityCountList.length; i++) {
            if (!this.opportunityCountList[i].operationCode) {
                this.warningMessage = this.lang().PLEASE_ENTER_VALID_OPERATION;
                this.showWarningMessage(this.warningMessage);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0; i < this.opportunityCountList.length && !error; i++) {
                for (let j = 0; j < this.orignalGridData.length && this.opportunityCountList[i].isNew && !error; j++) {
                    if (this.orignalGridData[j].operationCode == this.opportunityCountList[i].operationCode && this.orignalGridData[j].processCode == this.opportunityCountList[i].processCode) {
                        this.warningMessage = this.lang().DUPLICATE_RECORD_EXIST;
                        this.showWarningMessage(this.warningMessage);
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params: CreateOrUpdateOpportunityCountRequestDTO = {
                "gPnToOperationList": this.opportunityCountList,
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber": this.itemMasterRecord.partNumber
            };
            this.itemMasterOpportunityCountService.saveOrUpdateOpportunityCount(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "RELATION_EXIST") {
                        this.warningMessage = this.lang().DUPLICATE_RECORD_EXIST;
                    } else if (data.message == "INVALID_PROCESS_CODE") {
                        this.focusId = 'processCode';
                        this.warningMessage = this.lang().PLEASE_ENTER_VALID_PROCESS_CODE;
                    } else if (data.message == "INVALID_OPERATION") {
                        this.focusId = 'operationCode';
                        this.warningMessage = this.lang().PLEASE_ENTER_VALID_OPERATION;
                    } else if (data.message == "INVALID_LOGINID") {
                        this.focusId = 'emailTo';
                        this.warningMessage = this.lang().INVALID_LOGINID;
                    } else {
                        this.warningMessage = data.message;
                    }
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.loadOpportunityCountData();
                    this.dataGrid().getGridInstance().refresh();
                    this.isDataModified = false;
                }
            });
        }
    }

    deleteRow(row, defer, e): void {
        if (row) {
            let params: CreateOrUpdateOpportunityCountRequestDTO = {
                "partNumber": this.itemMasterRecord.partNumber,
                "operationCode": row.operationCode,
                "processCode": row.processCode,
                "businessUnit": row.businessUnit,
            };
            this.itemMasterOpportunityCountService.deleteOpportunityCount(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.showWarningMessage(this.warningMessage);
                    defer.reject(this.warningMessage);
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice(this.dataGrid().getGridInstance().getRowIndexByKey(row), 1);
                }
            });
        } else {
            defer.reject();
            e.cancel();
        }
    }

    //Find Form Start
    openGridProcessCodeFindForm(index) : void {
        let datagrid = this.dataGrid().getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            setTimeout(() => {
                this.processCodeFindForm.loadComponent().then(component => {
                    component.showFindForm();
                });
            }, 0);
        }
    }

    processCodeFindFormGridClickOK(data) : void {
        if (data && data[0].processCode) {
            this.gridDataKey.processCode = data[0].processCode;
            this.dataChanged();
        }
    }

    openGridOperationCodeFindForm(index) : void {
        let datagrid = this.dataGrid().getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            let params =
                setTimeout(() => {
                    this.operationCodeFindForm.loadComponent().then(component => {
                        component.showFindForm();
                    });
                }, 0);
        }
    }

    selectOperationFind(data) : void {
        if (data && data[0] && data[0].operationCode) {
            this.gridDataKey.operationCode = data[0].operationCode;
            this.dataChanged();
        }
    }

    openLoginIdForm(index) : void {
        let datagrid = this.dataGrid().getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        setTimeout(() => {
            this.loginIdFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    loginIdFindFormGridClickOK(data) : void {
        if (data && data[0].loginId) {
            this.gridDataKey.emailTo = data[0].loginId;
            this.gridDataKey.isModified = true;
            this.dataChanged();
        }
    }

    cleanup(eventType, transitionInfo?) : boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
