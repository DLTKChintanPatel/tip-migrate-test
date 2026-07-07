'use strict';
import { RiPgrpToComCritDTO } from "src/sm_client/app/common/dataservice/dto/riPgrpToComCritDTO.model";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {RiPartGroupToCommonCritService} from "./riPartGroupToCommonCrit.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import * as lodash from 'lodash';
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import BaseComponentController from "../../../baseComponent.controller";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {CommonCriteriaFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import {RowDraggingReorderEvent} from "devextreme/ui/data_grid";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";
import {ValueChangedEvent} from "devextreme/ui/text_box";
import { isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Component({
    selector: 'ri-part-group-to-common-crit',
    templateUrl: './riPartGroupToCommonCrit.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        CommonCriteriaFindFormComponent,
        WarehouseFindFormComponent,
        DxTextBoxModule
    ]
})

export class RiPartGroupToCommonCrit extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{

    domain : PartGroupToCommonRelationDomain;
    angularDataService : AngularDataService;
    riPartGroupToCommonCritListGridContainer:string;
    riPartGroupToCommonCritListGenericName:string;
    queryInactiveCriterias:boolean;
    isScreenReadOnly:boolean;
    riPartGroupToCommonCritService: RiPartGroupToCommonCritService;
    originalGridData: RiPgrpToComCritDTO[];
    relationDataEdited:boolean;
    gridcanupdate:boolean;
    relationNewRecord:boolean;
    commonCritDescription:string;
    commonCritCode:string;
    multiSelectCommonCritFindForm:boolean;
    oldData: RiPgrpToComCritDTO;
    commonCritListGridContainer:string;
    riPGCritGridDataSource: TipGridDataSource<any>;
    riPGCritGridHelper:GridHelper;
    riPartGroupToCommonCritListGridConfig: TipGridConfig<any>;
    gridDataCopyBeforeInserting: RiPgrpToComCritDTO[];
    locationGridKey: RiPgrpToComCritDTO;
    oldRecord: RiPgrpToComCritDTO;
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(e);
    }
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set CommonCriteriaFindFormInit(e: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(e);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(riPartGroupToCommonCritService: RiPartGroupToCommonCritService,
                ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain, tipSharedService: TipSharedService, router: Router,
                private featureFlagService: FeatureFlagService) {
        super('riPartGroupToCommonCrit', tipSharedService.tipHelpModalService.angularDataService, tipSharedService.navigationService,
                                                           ripartgrouptocommonrelationdomain, tipSharedService, router);
        super.activate();
        this.riPartGroupToCommonCritService = riPartGroupToCommonCritService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.angularDataService = tipSharedService.tipHelpModalService.angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
        this.riPartGroupToCommonCritListGridContainer = 'riPartGroupToCommonCritListGridContainer';
        this.riPartGroupToCommonCritListGenericName = 'riPartGroupToCommonCritListGenericName'
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.userData = this.angularDataService.getUser().getUserData();
        this.isScreenReadOnly = this.domain.accessType != 'E';
        this.originalGridData = [];
        this.domain.riPartGroupToCommonCritListGridData = [];
        //this.domain.currentSelectedRecord = null;

        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        this.subscribeToEventQueueService(this.domain, "PART_GROUP_RECORD_CHANGED", (event) => {
            self.loadCommonCritList()
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.riPGCritGridHelper = new GridHelper(this.angularDataService,this.riPartGroupToCommonCritListGridContainer, this.riPartGroupToCommonCritListGenericName, this.dataGrid.getGridInstance());
        this.riPGCritGridDataSource = new TipGridDataSource(
            this.domain.getPartGroupCritOriginalGridData.bind(this.domain),
            this.domain.getPartGroupCritList.bind(this.domain),
            this.domain.getCurrentPGCritData.bind(this.domain),
            this.domain.getCurrentPGCritIndex.bind(this.domain),
            this.domain.setPartGroupCritList.bind(this.domain),
            this.domain.setCurrentPGCritData.bind(this.domain),
            this.domain.setCurrentPGCritIndex.bind(this.domain)
        );
        this.riPartGroupToCommonCritListGridConfig = this.getPartGroupToCommonCritGridConfig();
        this.loadCommonCritList();
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let currentPartGroupCode = this.domain.getCurrentPartGroupData();
        if (!isObjectNullOrEmpty(currentPartGroupCode) ){
            let params = {
                "partGroup":    currentPartGroupCode.partGroup,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentPartGroupCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.riPartGroupToCommonCritService.getRIPartGroupToCommonCriteriaList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riPartGroupToCommonCritListGridData = data.partGrpToCommCritList;
                    this.originalGridData = lodash.cloneDeep(data.partGrpToCommCritList);
                    this.domain.partGroupCritList = lodash.cloneDeep(data.partGrpToCommCritList);
                    this.relationDataEdited = false;
                    this.riPGCritGridDataSource.refreshMapSource();
                    if (this.domain.riPartGroupToCommonCritListGridData.length) {
                        this.domain.currentSelectedRecord = this.domain.riPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }
    showMessageBox(message, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option);
    }
    getPartGroupToCommonCritGridConfig() {
        const self = this;
        let gridConfig =  GridComponent.getGridDefaultConfig<RiPgrpToComCritDTO>(this.riPartGroupToCommonCritListGridContainer)
        gridConfig['columns'] = this.riPartGroupToCommonCritService.getPartGroupToCommonCritListGridColumns(this.lang());
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;

        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.isScreenReadOnly,
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.domain.partGroupToCommonRelationGridState) {
                if (!this.domain.riPartGroupToCommonCritListGridData) {
                    this.domain.partGroupToCommonRelationGridState.selectedRowKeys = this.domain.riPartGroupToCommonCritListGridData;
                }
                e.component.state(this.domain.partGroupToCommonRelationGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            this.riPGCritGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.riPGCritGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
           this.domain.partGroupToCommonRelationGridState = e.component.state();
            e.component.endUpdate();
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.relationDataEdited) {
                this.domain.currentSelectedRecord = e.data;
            }
            this.changeSelectedRow();
        };
        gridConfig['onRowPrepared'] = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            $(e.rowElement).addClass('myRow').data('keyValue', e.key);
        };

        gridConfig.onEditingStart = (row) => {
            if (this.domain.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else {
                this.domain.currentSelectedRecord = row.data;
                this.oldData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                this.changeSelectedRow();
                row.cancel = false;
                if (row.column && row.column.dataField && (row.column.dataField != 'critCode' && row.column.dataField != 'warehouse' && row.column.dataField != 'critCodeOrder')) {
                    row.cancel = true;
                } else if (row.data.businessUnit != this.userData.businessUnit) {
                    row.cancel = true;
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == "critCode") {
                e.editorOptions.onValueChanged = (args) => {
                    if (this.featureFlagService.isEnabled(FeatureFlagKeys.RI_2720355)) {
                        // Bug 2720355: flag ON => do NOT run a duplicate check here. It fired prematurely during
                        // Find Form selection / cell editing (before Save) and did not reliably block the duplicate
                        // anyway. The duplicate is now validated and blocked on Save (backend
                        // riPartGrpToCommonCritSaveOrUpdate returns DUPLICATE_CRITERIA_EXISTS).
                        e.row.data.critCode = args.value;
                        self.relationDataEdited = true;
                    } else {
                        const currentCritCodes = this.originalGridData.map(crit => crit.critCode);
                        if (currentCritCodes.includes(args.value)) {
                            this.warningMessage = this.lang().DUPLICATE_CRITERIA_EXISTS;
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            e.row.data.critCode = args.value;
                            self.relationDataEdited = true;
                        }
                    }
                };
            }
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.min = -9999999999;
                e.editorOptions.max = 9999999999;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        gridConfig.rowDragging = {
            allowReordering:!this.isScreenReadOnly ,
            onReorder: this.handleCommonCriteriaReorder.bind(this),
            showDragIcons: false
        };
        return gridConfig;
    }

    changeSelectedRow():void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
    }

    handleCommonCriteriaReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.domain.riPartGroupToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.domain.riPartGroupToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.domain.riPartGroupToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.domain.riPartGroupToCommonCritListGridData[targetIndex];
        const changedCriterias = [];
        let draggingSequence = draggingRowKey.critCodeOrder;
        let targetSequence = targetRowKey.critCodeOrder;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        for (let dataIndex = 0; dataIndex < this.domain.riPartGroupToCommonCritListGridData.length; dataIndex++) {
            if ((this.domain.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (this.domain.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                this.domain.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                changedCriterias.push(this.domain.riPartGroupToCommonCritListGridData[dataIndex]);
            }
        }
        this.domain.riPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.domain.riPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        changedCriterias.push(this.domain.riPartGroupToCommonCritListGridData[targetIndex]);
        changedCriterias.push(this.domain.riPartGroupToCommonCritListGridData[draggingIndex]);
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        this.saveRIPartGroupToCommonCritList(changedCriterias);
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.domain.riPartGroupToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("RI", this.multiSelectCommonCritFindForm );
        });
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.domain.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.domain.riPartGroupToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("RI", false );
        });
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {

        if (selectedCriterias && selectedCriterias.length) {
            if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.partGroup = this.domain.getCurrentPartGroupData().partGroup;
                this.relationDataEdited = true;
            } else {
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "partGroup":        this.domain.getCurrentPartGroupData().partGroup,
                        "rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveRIPartGroupToCommonCritList(newCriterias);
            }
        }
    }

    saveRIPartGroupToCommonCritData() {
        this.saveRIPartGroupToCommonCritList([ this.domain.currentSelectedRecord ]);
    }

    saveRIPartGroupToCommonCritList(criteriaList) {
        if (criteriaList && criteriaList.length > 0) {
            let params = {
                "partGrpToCommCritList": criteriaList,
                "partGroup":             this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":          this.userData.businessUnit
            };
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "partGrpToCommCritList": selectedCriteriaRelationToBeDeactivated,
                "partGroup":             this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":          this.userData.businessUnit,
            };
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);

                    this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addPartGroupCommonCrit() {
        const newPartGroupToCommonCrit = {
            "critCode":           '',
            "critDesc":           '',
            "passFailedRequired": false,
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "partGroup":          this.domain.getCurrentPartGroupData().partGroup,
            "isCreating":         true
        };
        this.domain.riPartGroupToCommonCritListGridData.push(newPartGroupToCommonCrit);
        this.riPGCritGridDataSource.refreshMapSource();
        this.domain.currentSelectedRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.domain.riPartGroupToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.riPGCritGridDataSource.refreshMapSource();
        if (this.domain.riPartGroupToCommonCritListGridData.length) {
            this.domain.currentSelectedRecord = this.domain.riPartGroupToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.domain.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.warehouseFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.length > 0) {
            this.domain.currentSelectedRecord.warehouse = selectedRow[0].warehouse;
            this.relationDataEdited = true;
        }
    }

    criteCodeValueChanged(e: ValueChangedEvent, options:any){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.relationDataEdited = true;
    }

    focusOutOfCriteCode(e:any, options:any ){
        let value = e.component.option('value').toUpperCase();
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.RI_2720355)) {
            // Bug 2720355: flag ON => removed the premature duplicate check here. Duplicates are validated
            // and blocked on Save (backend), not during Find Form selection / cell focus-out.
            if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                options.data.critCode = value;
                this.relationDataEdited = true;
            }
        } else {
            const currentCritCodes = this.originalGridData.map(crit => crit.critCode);
            if (currentCritCodes.includes(value)) {
                this.warningMessage = this.lang().DUPLICATE_CRITERIA_EXISTS;
                this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                    options.data.critCode = value;
                    this.relationDataEdited = true;
                }
            }
        }
    }

    warehouseValueChanged(e: ValueChangedEvent, options:any){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.warehouse = e.value ? e.value.toUpperCase() : '';
        this.relationDataEdited = true;
    }

    focusOutOfWarehouse(e:any, options:any){
        let value = e.component.option('value') ? e.component.option('value').toUpperCase() : '';
        if (options.data.warehouse != value && (options.data.warehouse != null && value != "")) {
            options.data.warehouse = value;
            this.relationDataEdited = true;
        }
    }
}

