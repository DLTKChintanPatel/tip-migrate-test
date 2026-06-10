import { AfterViewInit, ChangeDetectionStrategy, Component, effect, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseToCommonCritService } from './riClauseToCommonCrit.service';
import { ClauseToCommonCritDomain } from '../clauseToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RiClauseToCommonCrit } from 'src/sm_client/app/common/dataservice/dto/riClauseToCommonCrit.model';
import DataSource from 'devextreme/data/data_source';
import * as lodash from 'lodash';
import { GetRiClauseToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiClauseToCommonCritListRequestDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiClauseToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riClauseToCritSaveOrUpdateRequestDTO.model';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { GClauseCode } from 'src/sm_client/app/common/dataservice/domain/gClauseCode.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
    selector: 'clause-to-common-crit-form-view',
    templateUrl: './riClauseToCommonCrit.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        CommonModule,
        DxTextBoxModule,
        GridComponent,
        CommonCriteriaFindFormComponent,
        WarehouseFindFormComponent
    ]
})
export class RiClauseToCommonCriteria extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riClauseToCommonCritService: RiClauseToCommonCritService;
    angularDataService: AngularDataService;
    domain: ClauseToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newClauseToCommonCritRecord: RiClauseToCommonCrit;
    record: GClauseCode;
    readOnly: boolean;
    commonCriteriaFindFormComponent = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    commonCriteriaFindFormSignal = viewChild(CommonCriteriaFindFormComponent);

    warehouseFindFormComponent = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    warehouseFindFormSignal = viewChild(WarehouseFindFormComponent);

    dataGrid = viewChild.required(GridComponent);
    codeMaintenanceFormViewComponent = viewChild.required(GenericCodeMaintenanceFormViewComponent);
   
    mapSource: DataSource<RiClauseToCommonCrit, RiClauseToCommonCrit>;
    riClauseToCommonCritListGridData = signal<RiClauseToCommonCrit[]>([]);
    originalGridData: RiClauseToCommonCrit[];
    relationDataEdited = signal<boolean>(false);
    currentSelectedRecord = signal<RiClauseToCommonCrit>({} as RiClauseToCommonCrit, { equal: () => false });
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
    riClauseToCommonCritListGridConfig = signal<TipGridConfig<RiClauseToCommonCrit>>({} as TipGridConfig<RiClauseToCommonCrit>);
    riClauseToCommonCritListGridHelper: GridHelper;

    constructor(riClauseToCommonCritService: RiClauseToCommonCritService,
        clauseToCommonCritDomain: ClauseToCommonCritDomain, tipSharedService: TipSharedService, router: Router) {
        super("riClauseToCommonCrit", tipSharedService.angularDataService, tipSharedService.navigationService, clauseToCommonCritDomain, tipSharedService, router);

        this.riClauseToCommonCritService = riClauseToCommonCritService;
        this.domain = clauseToCommonCritDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        effect(() => {
            const element = this.commonCriteriaFindFormSignal();
            if (element) {
                this.commonCriteriaFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.warehouseFindFormSignal();
            if (element) {
                this.warehouseFindFormComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.riClauseToCommonCritListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riClauseToCommonCritListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.originalGridData = [];
        this.riClauseToCommonCritListGridData.set([]);
        this.oldRecord = {};
        this.currentSelectedRecord.set({} as RiClauseToCommonCrit);
        this.refreshMapSource();
        this.relationDataEdited.set(false);
        this.record = {};
        this.riClauseToCommonCritListGridConfig.set(this.getClauseToCommonCritGridConfig());
        this.riClauseToCommonCritListGridHelper = new GridHelper(this.angularDataService, this.riClauseToCommonCritListGridContainer,
                this.riClauseToCommonCritListGridGenericName, this.dataGrid().getGridInstance());
        this.loadCommonCritList();
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.riClauseToCommonCritListGridData().slice(),
            "paginate": false
        });
    }

    loadCommonCritList() {
        this.relationDataEdited.set(false);
        this.relationNewRecord = false;
        let currentClauseCode = this.domain.currentSelectedRecord;
        if (currentClauseCode && currentClauseCode.clauseCode) {
            let params : GetRiClauseToCommonCritListRequestDTO = {
                "clauseCode":   currentClauseCode.clauseCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentClauseCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            this.riClauseToCommonCritService.getRiClauseToCommonCritRelList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.riClauseToCommonCritListGridData.set(data.clauseToCommonCritList);
                    this.originalGridData = lodash.cloneDeep(this.riClauseToCommonCritListGridData());
                    this.refreshMapSource();
                    this.relationDataEdited.set(false);
                    if (this.riClauseToCommonCritListGridData().length) {
                        this.currentSelectedRecord.set(this.riClauseToCommonCritListGridData()[0]);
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
        gridConfig['columns'] = this.riClauseToCommonCritService.getListGridColumns(this.lang());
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
           let dataGrid = this.dataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            let lastSelectedRow = self.currentSelectedRecord();
            if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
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
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);

                        self_.domain.clauseCritList = items;
                    });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited()) {
                    this.currentSelectedRecord.set(e.data);
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if ((JSON.stringify(this.currentSelectedRecord()) !== JSON.stringify( e.data)) && this.relationDataEdited()) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord.set(e.data);
                this.changeSelectedRow();
                e.cancel = false;
                this.oldRecord.riClauseToCritPk = e.data.riClauseToCritPk;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData());
                if (e.column && e.column.dataField && (e.column.dataField != 'critCode' && e.column.dataField != 'warehouse')) {
                    e.cancel = true;
                } else if (e.data.businessUnit != this.userData.businessUnit) {
                    e.cancel = true;
                }
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            //e.rowElement.addClass('myRow').data('keyValue', e.key);
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationDataEdited() == false && e.data) {
                self.currentSelectedRecord.set(e.data);
            }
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
        const targetIndex = this.riClauseToCommonCritListGridData().indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.riClauseToCommonCritListGridData().indexOf(e.itemData);
        const draggingRowKey = this.riClauseToCommonCritListGridData()[draggingIndex];
        const targetRowKey = this.riClauseToCommonCritListGridData()[targetIndex];
        let draggingSequence = draggingRowKey.critCodeOrder;
        let targetSequence = targetRowKey.critCodeOrder;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        let changedCriterias : RiClauseToCommonCrit[] = [];
        this.riClauseToCommonCritListGridData().forEach(row => {
            if (row.critCodeOrder > Math.min(targetSequence, draggingSequence) && row.critCodeOrder < Math.max(targetSequence, draggingSequence)) {
                row.critCodeOrder += draggingDirection;
                changedCriterias.push(row);
            }
        });
        this.riClauseToCommonCritListGridData()[targetIndex].critCodeOrder += draggingDirection;
        this.riClauseToCommonCritListGridData()[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        this.riClauseToCommonCritListGridData().splice(draggingIndex, 1);
        this.riClauseToCommonCritListGridData().splice(targetIndex, 0, draggingRowKey);
        this.riClauseToCommonCritListGridData.set([...this.riClauseToCommonCritListGridData()]);
        this.dataGrid().getGridInstance().refresh();
        this.dataGrid().getGridInstance().repaint();
        this.saveClauseToCommonCritList(changedCriterias,true);
    }

    changeSelectedRow() {
       let dataGrid = this.dataGrid().getGridInstance();
       dataGrid.selectRows([this.currentSelectedRecord()], false);
    }

    openCommonCritGridFindForm(index: number) {
        let dataGrid = this.dataGrid().getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited() || this.relationNewRecord) && this.currentSelectedRecord() != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData());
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
                this.relationDataEdited.set(true);
            } else {
                const newCriterias : RiClauseToCommonCrit[]= [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj :RiClauseToCommonCrit = {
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
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.riClauseToCommonCritListGridData());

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
        this.saveClauseToCommonCritList([ this.currentSelectedRecord() ]);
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
                this.relationDataEdited.set(false);
                if (!isDragging) {
                    this.loadCommonCritList();
                }
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateClauseToCommonCritData();
                }
            });
    }

    deactivateClauseToCommonCritData() {
       let dataGrid = this.dataGrid().getGridInstance();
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
                    this.relationDataEdited.set(false);
                    this.loadCommonCritList();
                }
            });
        }
    }

    addClauseCommonCrit() {
        const newClauseToCommonCrit : RiClauseToCommonCrit = {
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

        this.riClauseToCommonCritListGridData.update(arr => [...arr, newClauseToCommonCrit]);
        this.refreshMapSource();
        this.currentSelectedRecord.set(newClauseToCommonCrit);
        this.selectedRelationIndex = this.riClauseToCommonCritListGridData().length - 1;
        this.relationDataEdited.set(true);
        this.relationNewRecord = true;
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.refresh();
        this.changeSelectedRow();
    }

    rowCancelChanges() {
        this.relationDataEdited.set(false);
        this.relationNewRecord = false;
        this.riClauseToCommonCritListGridData.set(lodash.cloneDeep(this.originalGridData));
        this.refreshMapSource();

        if (this.riClauseToCommonCritListGridData().length) {
            this.selectedRelationIndex = 0;
            this.currentSelectedRecord.set(this.riClauseToCommonCritListGridData()[0]);
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index: number) {
       let dataGrid = this.dataGrid().getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited() || this.relationNewRecord) && this.currentSelectedRecord() != this.locationGridKey) {
            return;
        }
        this.warehouseFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(rowData) {
        if (rowData) {
            this.currentSelectedRecord().warehouse = rowData[0].warehouse;
            this.currentSelectedRecord.set(this.currentSelectedRecord());
            this.relationDataEdited.set(true);
        }
    }

    canEditRecord() {
        let currentClauseCode = this.domain.currentSelectedRecord;
        return !this.domain.isViewOnly() && !this.objectIsNullOrEmpty(currentClauseCode) && currentClauseCode.RStatus === "A";
    }

    cleanup(eventType: CleanUpEvents, transitionInfo: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
        this.currentSelectedRecord().critCode = lodash.cloneDeep(options.data.critCode);
        this.currentSelectedRecord.set(this.currentSelectedRecord());
        this.relationDataEdited.set(true);
	}

    onWareHouseValueChanged(e: ValueChangedEvent,options) {
		options.data.warehouse = lodash.toUpper(e.value);
        this.currentSelectedRecord().warehouse = lodash.cloneDeep(options.data.warehouse);
        this.currentSelectedRecord.set(this.currentSelectedRecord());
        this.relationDataEdited.set(true);
	}
    
}

