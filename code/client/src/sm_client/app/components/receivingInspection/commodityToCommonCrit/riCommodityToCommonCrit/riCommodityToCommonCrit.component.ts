// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiCommodityToCommonCritService } from './riCommodityToCommonCrit.service';
import { CommodityToCommonCritDomain } from '../commodityToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { isNullOrEmptyString, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { ValueChangedEvent } from 'devextreme/ui/filter_builder';
import * as lodash from 'lodash';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import DataSource from 'devextreme/data/data_source';
import { RiCommodityToCommonDTO } from 'src/sm_client/app/common/dataservice/dto/riCommodityToCommonDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RiCommodityToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommodityToCritSaveOrUpdateRequestDTO.model';
import { GetRiCommodityToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiCommodityToCommonCritListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'commodity-to-common-crit-form-view',
    templateUrl: './riCommodityToCommonCrit.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiCommodityToCommonCrit extends BaseComponentController implements OnInit, OnDestroy {
    riCommodityToCommonCritService: RiCommodityToCommonCritService;
    angularDataService: AngularDataService;
    domain: CommodityToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCommodityToCommonCritRecord: RiCommodityToCommonDTO;
    record: GCommCode;
    vari: any[];
    readOnly: boolean;
    commonCriteriaFindFormComponent = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    mapSource: DataSource<RiCommodityToCommonDTO, RiCommodityToCommonDTO>;
    riCommodityToCommonCritListGridData: RiCommodityToCommonDTO[];
    originalGridData: RiCommodityToCommonDTO[];
    relationDataEdited: boolean;
    currentSelectedRecord: RiCommodityToCommonDTO = {};
    selectedRelationIndex: number;
    oldRecord: RiCommodityToCommonDTO;
    gridDataCopyBeforeInserting: RiCommodityToCommonDTO[];
    locationGridKey: RiCommodityToCommonDTO;
    relationNewRecord: boolean;
    multiSelectCommonCritFindForm: boolean;
    commonCritDescription: string;
    commonCritCode: string;
    riCommodityToCommonCritListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riCommodityToCommonCritListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riCommodityToCommonCritListGridConfig: TipGridConfig<RiCommodityToCommonDTO>;
    riCommodityToCommonCritListGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    oldData: RiCommodityToCommonDTO;
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindFormComponent.componentSetter(element);
    }

    warehouseFindFormComponent = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.warehouseFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(riCommodityToCommonCritService: RiCommodityToCommonCritService,
        commodityToCommonCritDomain: CommodityToCommonCritDomain,  tipSharedService: TipSharedService) {
        super("riCommodityToCommonCrit", tipSharedService.angularDataService, tipSharedService.navigationService, commodityToCommonCritDomain, tipSharedService);

        this.riCommodityToCommonCritService = riCommodityToCommonCritService;
        this.domain = commodityToCommonCritDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.riCommodityToCommonCritListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMODITY_TO_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riCommodityToCommonCritListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMODITY_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.originalGridData = [];
        this.riCommodityToCommonCritListGridData = [];
        this.refreshMapSource();
        this.relationDataEdited = false;
        this.loadCommonCritList();
        this.currentSelectedRecord = {};
        this.record = {};
        this.riCommodityToCommonCritListGridConfig = this.getCommodityToCommonCritGridConfig();
        this.riCommodityToCommonCritListGridHelper = new GridHelper(this.angularDataService, this.riCommodityToCommonCritListGridContainer, 
                this.riCommodityToCommonCritListGridGenericName, this.dataGrid.getGridInstance());
    }
    
    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.riCommodityToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let currentCommodityCode = this.domain.currentSelectedRecord;
        if (currentCommodityCode && currentCommodityCode.commRefNum) {
            let params : GetRiCommodityToCommonCritListRequestDTO = {
                "commRefNum":   currentCommodityCode.commRefNum,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentCommodityCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            this.riCommodityToCommonCritService.getRiCommodityToCommonCritRelList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.riCommodityToCommonCritListGridData = data.riCommodityToCommList;
                    this.originalGridData = lodash.cloneDeep(this.riCommodityToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riCommodityToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getCommodityToCommonCritGridConfig() {
        const self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommodityToCommonCritListGridContainer);
        gridConfig['columns'] = this.riCommodityToCommonCritService.getListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;

        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.isViewOnly(),
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let dataGrid = this.dataGrid.getGridInstance();
            let lastSelectedRow = self.currentSelectedRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.commodityCritList = (this.mapSource.store() as any)._array.slice();
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .then(function (items) {
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);

                        self_.domain.commodityCritList = items;
                    });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.currentSelectedRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
           // e.rowElement.addClass('myRow').data('keyValue', e.key);
        };

        gridConfig.onEditingStart = (row) => {
            if (this.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else {
                this.currentSelectedRecord = row.data;
                this.oldData = lodash.cloneDeep(this.currentSelectedRecord);
                this.changeSelectedRow();
                row.cancel = false;
                if (row.column && row.column.dataField && (row.column.dataField != 'critCode' && row.column.dataField != 'warehouse')) {
                    row.cancel = true;
                } else if (row.data.businessUnit != this.userData.businessUnit) {
                    row.cancel = true;
                }
            }
        };

        gridConfig.rowDragging = {
            allowReordering: true,
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
        };
        
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    oneIfNull(x) {
        if (x === null || x === undefined || x === '') {
            return 1;
        } else {
            return x;
        }
    }

    saveCommodityToCommonCritData() {
        if (this.isValidToSave()) {
            this.saveCommodityToCommonCritList([ this.currentSelectedRecord ]);
        }
    }

    processCriteriaListForSave(criteriaList){
        criteriaList.forEach( criteria => criteria.warehouse = criteria.warehouse?.trim() ? criteria.warehouse : null);
        return criteriaList;
    }

    saveCommodityToCommonCritList(criteriaList,isDragging?: boolean) {
        let params : RiCommodityToCritSaveOrUpdateRequestDTO = {
            "riCommodityToCommList": this.processCriteriaListForSave(criteriaList),
            "commRefNum":            this.domain.currentSelectedRecord.commRefNum,
            "businessUnit":          this.userData.businessUnit,
        };
        this.riCommodityToCommonCritService.riCommodityToCommonCritSaveOrUpdate(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                if (!isDragging) {
                    this.loadCommonCritList();
                }
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateCommodityToCommonCritData();
                }
            });
    }

    deactivateCommodityToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params : RiCommodityToCritSaveOrUpdateRequestDTO = {
                "riCommodityToCommList": selectedCriteriaRelationToBeDeactivated,
                "commRefNum":            this.domain.currentSelectedRecord.commRefNum,
                "businessUnit":          this.userData.businessUnit
            };
            this.riCommodityToCommonCritService.riCommodityToCommonCritSaveOrUpdate(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationDataEdited = false;
                    this.loadCommonCritList();
                }
            });
        }
    }

    getMaxCritCodeOrder () {
        let maxCritCodeOrder : number = 0;
        for (let item of this.riCommodityToCommonCritListGridData) {
            maxCritCodeOrder = Math.max(maxCritCodeOrder, this.oneIfNull(item.critCodeOrder));
        }
        return maxCritCodeOrder;
    }

    addCommodityCommonCrit() {
        let newCommodityToCommonCrit : RiCommodityToCommonDTO = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    this.getMaxCritCodeOrder() + 1,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "commRefNum":       this.domain.currentSelectedRecord.commRefNum,
            //"rStatus":          "A",
            "isCreating":       true
        };

        this.riCommodityToCommonCritListGridData.push(newCommodityToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newCommodityToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshGrid();
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.riCommodityToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.refreshMapSource();

        if (this.riCommodityToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    refreshGrid() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
    }

    isValidToSave() {
        if (isNullOrEmptyString(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].ENTER_VALID_COMMON_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.riCommodityToCommonCritListGridData.map(item => {
            return item.critCode;
        }).indexOf(this.currentSelectedRecord.critCode) != this.riCommodityToCommonCritListGridData.map(item => {
            return item.critCode;
        }).lastIndexOf(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        let exist = relationList.some(item => this.riCommodityToCommonCritListGridData.some(item2 => item2.critCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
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

    onReorderTask(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.riCommodityToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.riCommodityToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.riCommodityToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.riCommodityToCommonCritListGridData[targetIndex];
        let draggingSequence = this.oneIfNull(draggingRowKey.critCodeOrder);
        let targetSequence = this.oneIfNull(targetRowKey.critCodeOrder);
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        let changedCriterias : RiCommodityToCommonDTO[] = [];
        this.riCommodityToCommonCritListGridData.forEach(row => {
            let item = row;
            let order = this.oneIfNull(item.critCodeOrder);
            if (order > Math.min(targetSequence, draggingSequence) && order < Math.max(targetSequence, draggingSequence)) {
                row.critCodeOrder += draggingDirection;
                changedCriterias.push(row);
            }
        });
        let moveToCritCodeOrder = this.oneIfNull(moveTo.critCodeOrder);
        this.riCommodityToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.riCommodityToCommonCritListGridData[draggingIndex].critCodeOrder = moveToCritCodeOrder;
        this.riCommodityToCommonCritListGridData.splice(draggingIndex, 1);
        this.riCommodityToCommonCritListGridData.splice(targetIndex, 0, draggingRowKey);
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        this.saveCommodityToCommonCritList(changedCriterias,true);
    }

    openCommonCritGridFindForm(index: number) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riCommodityToCommonCritListGridData);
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
                // this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                //this.locationGridKey.rStatus = 'A';
                this.locationGridKey.commRefNum = this.domain.currentSelectedRecord.commRefNum;
                this.relationNewRecord = true;
                this.relationDataEdited = true;
            } else {
                if (!this.isValidForMultipleInsert(selectedCriterias)) {
                    return;
                }
                const newCriterias :RiCommodityToCommonDTO[]= [];
                const maxCritCodeOrder = this.getMaxCritCodeOrder();
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj : RiCommodityToCommonDTO = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    maxCritCodeOrder + 1 + i,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "commRefNum":       this.domain.currentSelectedRecord.commRefNum,
                        //"rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveCommodityToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riCommodityToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm('RI',true);
        });
    }

    openWarehouseFindFormModal(index: number) {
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

    recordChanged(record: any) {
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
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

