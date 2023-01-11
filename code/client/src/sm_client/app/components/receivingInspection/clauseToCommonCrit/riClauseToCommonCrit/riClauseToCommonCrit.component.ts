// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { RiClauseToCommonCritService } from './riClauseToCommonCrit.service';
import { ClauseToCommonCritDomain } from '../clauseToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import angular from 'angular';
import { GenericCodeMaintenanceFormViewComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { RiClauseToCommonCrit } from 'src/sm_client/app/common/dataservice/dto/riClauseToCommonCrit.model';
import DataSource from 'devextreme/data/data_source';
import lodash from 'lodash';
import { GetRiClauseToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiClauseToCommonCritListRequestDTO.model';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { RiClauseToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riClauseToCritSaveOrUpdateRequestDTO.model';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { WarehouseFindFormComponent } from '../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { GClauseCode } from 'src/sm_client/app/common/dataservice/domain/gClauseCode.model';

@Component({
    selector: 'clause-to-common-crit-form-view',
    templateUrl: './riClauseToCommonCrit.html'
})
export class RiClauseToCommonCriteria extends BaseComponentController implements OnInit, OnDestroy {
    riClauseToCommonCritService: RiClauseToCommonCritService;
    dataService: DataService;
    domain: ClauseToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newClauseToCommonCritRecord: RiClauseToCommonCrit;
    record: GClauseCode;
    vari: any[];
    readOnly: boolean;
    commonCriteriaFindFormComponent = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindFormComponent.componentSetter(element);
    }

    warehouseFindFormComponent = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.warehouseFindFormComponent.componentSetter(element);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
   
    mapSource: DataSource<RiClauseToCommonCrit, RiClauseToCommonCrit>;
    riClauseToCommonCritListGridData: RiClauseToCommonCrit[];
    originalGridData: RiClauseToCommonCrit[];
    relationDataEdited: boolean;
    currentSelectedRecord: RiClauseToCommonCrit;
    selectedRelationIndex: number;
    isScreenReadOnly: boolean;
    oldRecord: RiClauseToCommonCrit;
    gridDataCopyBeforeInserting: RiClauseToCommonCrit[];
    locationGridKey: RiClauseToCommonCrit;
    relationNewRecord: boolean;
    multiSelectCommonCritFindForm: boolean;
    commonCritDescription: string;
    commonCritCode: string;
    riClauseToCommonCritListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riClauseToCommonCritListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riClauseToCommonCritListGridConfig: TipGridConfig<RiClauseToCommonCrit>;
    riClauseToCommonCritListGridHelper: GridHelper;


    constructor(riClauseToCommonCritService: RiClauseToCommonCritService,
        clauseToCommonCritDomain: ClauseToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("riClauseToCommonCrit", tipSharedService.dataService, uiRouter, clauseToCommonCritDomain, tipSharedService);

        this.riClauseToCommonCritService = riClauseToCommonCritService;
        this.domain = clauseToCommonCritDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.riClauseToCommonCritListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riClauseToCommonCritListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME;
        if (!this.objectIsNullOrEmpty(this.domain.currentSelectedRecord)) {
            this.loadCommonCritList();
        } 
        this.originalGridData = [];
        this.riClauseToCommonCritListGridData = [];
        this.oldRecord = {};
        this.currentSelectedRecord = {};
        this.refreshMapSource();
        this.relationDataEdited = false;
        this.record = {};
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.riClauseToCommonCritListGridConfig = this.getClauseToCommonCritGridConfig();
        this.riClauseToCommonCritListGridHelper = new GridHelper(this.dataService, this.riClauseToCommonCritListGridContainer, 
                this.riClauseToCommonCritListGridGenericName, this.dataGrid.getGridInstance());
    }


    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.riClauseToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        let currentClauseCode = this.domain.currentSelectedRecord;
        if (currentClauseCode) {
            let params : GetRiClauseToCommonCritListRequestDTO = {
                "clauseCode":   currentClauseCode.clauseCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentClauseCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.riClauseToCommonCritService.getRiClauseToCommonCritRelList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.riClauseToCommonCritListGridData = data.clauseToCommonCritList;
                    this.originalGridData = lodash.cloneDeep(this.riClauseToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riClauseToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riClauseToCommonCritListGridData[0];
                        this.selectedRelationIndex = 0;
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getClauseToCommonCritGridConfig() {
        const self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.riClauseToCommonCritListGridContainer);
        gridConfig['columns'] = this.riClauseToCommonCritService.getListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isViewOnly()
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            $log.info('onContentReady', e);
           let dataGrid = this.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            let lastSelectedRow = self.currentSelectedRecord;
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            // if (!this.domain.isViewOnly()) {
            //     this.initDragging(e.element, this);
            // }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.clauseCritList = (this.mapSource.store() as any)._array.slice();
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .then(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.clauseCritList = items;
                    });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.currentSelectedRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if ((JSON.stringify(this.currentSelectedRecord) !== JSON.stringify( e.data)) && this.relationDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data;
                this.changeSelectedRow();
                e.cancel = false;
                this.oldRecord.riClauseToCritPk = e.data.riClauseToCritPk;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData);
                if (e.column && e.column.dataField && (e.column.dataField != 'critCode' && e.column.dataField != 'warehouse')) {
                    e.cancel = true;
                } else if (e.data.businessUnit != this.userData.businessUnit) {
                    e.cancel = true;
                }
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            //e.rowElement.addClass('myRow').data('keyValue', e.key);
        };

        gridConfig.onCellClick = (e) => {
            if ((!self.canEditRecord()) || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
            } else {
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
            }
        };

        gridConfig.rowDragging = {
            allowReordering: true,
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
        };

    
        return gridConfig;
    }

    onReorderTask(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.riClauseToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.riClauseToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.riClauseToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.riClauseToCommonCritListGridData[targetIndex];
        let draggingSequence = draggingRowKey.critCodeOrder;
        let targetSequence = targetRowKey.critCodeOrder;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        let changedCriterias : RiClauseToCommonCrit[] = [];
        this.riClauseToCommonCritListGridData.forEach(row => {
            if (row.critCodeOrder > Math.min(targetSequence, draggingSequence) && row.critCodeOrder < Math.max(targetSequence, draggingSequence)) {
                row.critCodeOrder += draggingDirection;
                changedCriterias.push(row);
            }
        });
        this.riClauseToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.riClauseToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        this.riClauseToCommonCritListGridData.splice(draggingIndex, 1);
        this.riClauseToCommonCritListGridData.splice(targetIndex, 0, draggingRowKey);
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        this.saveClauseToCommonCritList(changedCriterias,true);
    }

    changeSelectedRow() {
       let dataGrid = this.dataGrid.getGridInstance();
       dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        this.commonCriteriaFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm('RI',false);
        });
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias: CommonCriteriaFindFormEvent) {

        if (selectedCriterias && selectedCriterias.length) {
            if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                //this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                //this.locationGridKey.rStatus = 'A';
                this.locationGridKey.clauseCode = this.domain.currentSelectedRecord.clauseCode;
                this.relationNewRecord = true;
                this.relationDataEdited = true;
            } else {
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        //"critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "clauseCode":       this.domain.currentSelectedRecord.clauseCode,
                       // "rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveClauseToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm('RI',true);
        });
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    saveClauseToCommonCritData() {
        this.saveClauseToCommonCritList([ this.currentSelectedRecord ]);
    }

    saveClauseToCommonCritList(criteriaList,isDragging?: boolean) {
        let params : RiClauseToCritSaveOrUpdateRequestDTO = {
            "clauseToCommonCritList": criteriaList,
            "clauseCode":             this.domain.currentSelectedRecord.clauseCode,
            "businessUnit":           this.userData.businessUnit
        };
        this.riClauseToCommonCritService.riClauseToCommonCritSaveOrUpdate(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                if (!isDragging) {
                    this.loadCommonCritList();
                }
            }
        });
    }

    activateClauseToCommonCritData() {
       let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = [];
        for (let i = 0;i < selectedCriterias.length ; i++) {
            let criteriaObj = {
                "riClauseToCritPk":   selectedCriterias[i].riClauseToCritPk,
                "critCode":         selectedCriterias[i].critCode,
                "critDesc":         selectedCriterias[i].critDesc,
                "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                "businessUnit":     selectedCriterias[i].businessUnit,
                "clauseCode":       this.domain.currentSelectedRecord.clauseCode,
                //"rStatus":          "A"
            };
            criteriasToBeActivated.push(criteriaObj);
        }
        let params : RiClauseToCritSaveOrUpdateRequestDTO = {
            "clauseToCommonCritList": criteriasToBeActivated,
            "clauseCode":             this.domain.currentSelectedRecord.clauseCode,
            "businessUnit":           this.userData.businessUnit
        };
        this.riClauseToCommonCritService.riClauseToCommonCritSaveOrUpdate(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                this.loadCommonCritList();
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateClauseToCommonCritData();
                }
            });
    }

    deactivateClauseToCommonCritData() {
       let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params : RiClauseToCritSaveOrUpdateRequestDTO = {
                "clauseToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "clauseCode":             this.domain.currentSelectedRecord.clauseCode,
                "businessUnit":           this.userData.businessUnit
            };
            this.riClauseToCommonCritService.riClauseToCommonCritSaveOrUpdate(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationDataEdited = false;
                    this.loadCommonCritList();
                }
            });
        }
    }

    addClauseCommonCrit() {
        const newClauseToCommonCrit = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    null,
            "origBusinessUnit": this.userData.businessUnit,
            "riClauseToCritPk":   0,
            "businessUnit":     this.userData.businessUnit,
            "clauseCode":       this.domain.currentSelectedRecord.clauseCode,
            //"rStatus":          "A",
            "isCreating":       true
        };

        this.riClauseToCommonCritListGridData.push(newClauseToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newClauseToCommonCrit;
        this.selectedRelationIndex = this.riClauseToCommonCritListGridData.length - 1;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
        dataGrid.selectRowsByIndexes([this.domain.clauseCritList.length - 1]);
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.riClauseToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.refreshMapSource();

        if (this.riClauseToCommonCritListGridData.length) {
            this.selectedRelationIndex = 0;
            this.currentSelectedRecord = this.riClauseToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {
       let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.warehouseFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(rowData) {
        if (rowData) {
            this.currentSelectedRecord.warehouse = rowData[0].warehouse;
            this.relationDataEdited = true;
        }
    }

    canEditRecord() {
        let currentClauseCode = this.domain.currentSelectedRecord;
        return !this.domain.isViewOnly() && !this.objectIsNullOrEmpty(currentClauseCode) && currentClauseCode.RStatus === "A";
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

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (this.objectIsNullOrEmpty(record) && !this.domain.isNewRecord());
        this.loadCommonCritList();
    }

    onCritCodeValueChanged(e: ValueChangedEvent,options) {
		options.data.critCode = lodash.toUpper(e.value);
        this.currentSelectedRecord.critCode = lodash.cloneDeep(options.data.critCode);
        this.relationDataEdited = true;
	}

    onWareHouseValueChanged(e: ValueChangedEvent,options) {
		options.data.warehouse = lodash.toUpper(e.value);
        this.currentSelectedRecord.warehouse = lodash.cloneDeep(options.data.warehouse);
        this.relationDataEdited = true;
	}
    
}

