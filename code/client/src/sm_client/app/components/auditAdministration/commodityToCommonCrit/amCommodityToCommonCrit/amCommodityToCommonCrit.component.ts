'use strict';

import DataSource from 'devextreme/data/data_source';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AmCommToCrit } from 'src/sm_client/app/common/dataservice/domain/amCommToCrit.model';
import { AmCommToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCommToCritSaveOrUpdateRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CommonCriteriaFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AmCommodityToCommoncritCommonController } from '../amCommdityToCommonCritCommon.controller';
import { AmCommodityToCommonRealtionDomain } from '../amCommodityToCommonRelation.domain';
import { AmCommodityToCommonCritService } from './amCommodityToCommonCrit.service';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'am-commodity-to-common-crit',
    templateUrl: './amCommodityToCommonCrit.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DxTextBoxModule,
        CommonCriteriaFindFormComponent
    ]
})
export class AmCommodityToCommonCrit extends AmCommodityToCommoncritCommonController implements OnInit, OnDestroy, AfterViewInit {
    amCommodityToCommonCritGridConfig: TipGridConfig<any>;
    amCommodityToCommonCritListGridContainer: string;
    amCommodityToCommonCritListGridData: AmCommToCrit[];
    amCommodityToCommonCritListGridGenericName: string;
    amCommodityToCommonCritService: AmCommodityToCommonCritService;
    commonCritCode: string;
    commonCritDescription: string;
    currentSelectedRecord: AmCommToCrit = {};
    domain: AmCommodityToCommonRealtionDomain;
    gridcanupdate: boolean;
    gridDataCopyBeforeInserting: AmCommToCrit[];
    gridHelper: GridHelper;
    isScreenReadOnly: boolean;
    locationGridKey: AmCommToCrit;
    mapSource: DataSource;
    messageDialogBoxService: MessageDialogBoxService;
    multiSelectCommonCritFindForm: boolean;
    oldData: AmCommToCrit;
    originalGridData: AmCommToCrit[];
    queryInactiveCriterias: boolean;
    relationDataEdited: boolean;
    relationNewRecord: boolean;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(element);
    }

    constructor(
        amCommodityToCommonCritService: AmCommodityToCommonCritService,
        domain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super('amCommodityToCommonCrit', domain, tipSharedService, router);

        this.amCommodityToCommonCritService = amCommodityToCommonCritService;
        this.domain = domain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, 'COMMODITY_CHANGED', ()=>{
            this.loadCommonCritList();
        });
        this.initializeVariables();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(
            this.tipSharedService.angularDataService,
            this.amCommodityToCommonCritListGridContainer,
            this.amCommodityToCommonCritListGridGenericName,
            this.dataGrid.getGridInstance()
        );
        this.amCommodityToCommonCritGridConfig = this.getCommodityToCommonCritGridConfig();
        this.loadCommonCritList();
    }

    initializeVariables(){
        this.amCommodityToCommonCritListGridContainer = 'amCommodityToCommonCritListGridContainer';
        this.amCommodityToCommonCritListGridGenericName = 'amCommodityToCommonCritListGridGenericName';
        this.isScreenReadOnly = false;
        this.queryInactiveCriterias = false;

        if (this.userData.menuAccessMap.AMfrmAmCommodityToCriteria389.accessType == "V") {
            this.isScreenReadOnly = true;
        }

        this.amCommodityToCommonCritListGridData = [];
        this.domain.dataGrid = this.dataGrid;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.originalGridData = [];
        this.relationDataEdited = false;

        this.refreshMapSource();
    }

    cleanup(eventType: any, transitionInfo?: any) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType = " + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate = ", transitionInfo.goingToState);
                if (this.relationDataEdited && (transitionInfo.goingToState != transitionInfo.leavingState)) {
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

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store"     : this.amCommodityToCommonCritListGridData.slice(),
            "paginate"  : false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        let currentCommodityCode = this.domain.getCurrentCommodityCodeData();
        if (currentCommodityCode && $('#commodityCode').val()) {
            let params = {
                "commRef":                currentCommodityCode.commRefNum,
                "businessUnit":           this.userData.businessUnit,
                "parentBusinessUnit":     this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "activatedCriterias":     !this.queryInactiveCriterias,
                "getAllRecords":          true,
                "queryLbu":               this.domain.usingChildren,
            };
            this.amCommodityToCommonCritService.getCommodityToCommonCriteriaList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#commodityCritWarningModal');
                } else {
                    this.amCommodityToCommonCritListGridData = data.commodityToCommonCritList;
                    this.originalGridData = lodash.cloneDeep(this.amCommodityToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amCommodityToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amCommodityToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getCommodityToCommonCritGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amCommodityToCommonCritListGridContainer);

        gridConfig.columns = this.amCommodityToCommonCritService.getCommodityToCommonCritListGridColumns(this.vari[0]);
        gridConfig.paging = { "pageSize": 10 };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode"          : 'cell',
            "allowUpdating" : !this.isScreenReadOnly,
        };
        gridConfig.rowDragging = {
            allowReordering: !this.domain.isViewOnly(),
            onReorder: this.handleReorder.bind(this),
            showDragIcons: false
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let dataGrid = this.dataGrid.getGridInstance();
            let lastSelectedRow = this.currentSelectedRecord;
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
            this.domain.commodityCritList = (this.mapSource.store() as any)._array;

            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load().then(function (items) {
                    // TODO: Fix hlog usage - $log.info('filtered datasource', items);
                    self_.domain.commodityCritList = items;
                });
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.currentSelectedRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };

        gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            $(e.rowElement).addClass('myRow').data('keyValue', e.key);
        };

        gridConfig.onEditingStart = (row) => {
            if (this.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.currentSelectedRecord = row.data;
                this.oldData = lodash.cloneDeep(this.currentSelectedRecord);
                this.changeSelectedRow();
                row.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = (args)=>{
                    e.row.data.critCodeOrder = args.value;
                    this.relationDataEdited = true;
                };
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    handleReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.amCommodityToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.amCommodityToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.amCommodityToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.amCommodityToCommonCritListGridData[targetIndex];
        const draggingSequence = draggingRowKey.critCodeOrder;
        const targetSequence = targetRowKey.critCodeOrder;
        
        let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
        const changedCriterias: AmCommToCrit[] = [];
        for (let dataIndex = 0; dataIndex < this.amCommodityToCommonCritListGridData.length; dataIndex++) {
            if ((this.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) 
                && (this.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))
            ) {
                this.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                changedCriterias.push(this.amCommodityToCommonCritListGridData[dataIndex]);
            }
        }

        this.amCommodityToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.amCommodityToCommonCritListGridData[draggingIndex].critCodeOrder = targetRowKey.critCodeOrder;
        changedCriterias.push(this.amCommodityToCommonCritListGridData[targetIndex]);
        changedCriterias.push(this.amCommodityToCommonCritListGridData[draggingIndex]);

        this.saveCommodityToCommonCritList(changedCriterias);
    }

    findFormCommonCrit(multiSelect: boolean) {
        this.multiSelectCommonCritFindForm = multiSelect;
        this.commonCriteriaFindForm.loadComponent().then((element) => {
            element.showFindForm("AM", multiSelect);
        })
    }

    openCommonCritGridFindForm(index: number) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amCommodityToCommonCritListGridData);
        //this.multiSelectCommonCritFindForm = false;
        //showModal('#commonCriteriaQuery'); //* this may be redundant
        this.findFormCommonCrit(false);
    }

    commonCriteriaFindFormGridClickOK(selectedCriterias: AmCommToCrit[]) {
        hideModal('#commonCriteriaQuery'); //! this might not work

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amCommodityToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                showModal('#commodityCritWarningModal');
            } else if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.commRefNum = this.domain.getCurrentCommodityCodeData().commRefNum;
                this.relationNewRecord = true;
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
                        "commRefNum":       this.domain.getCurrentCommodityCodeData().commRefNum,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveCommodityToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amCommodityToCommonCritListGridData);

        //this.multiSelectCommonCritFindForm = true;
        //showModal('#commonCriteriaQuery'); //* this might be redundant
        this.findFormCommonCrit(true);
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    commonCritGridClickCancel() {
        hideModal('#commonCriteriaQueryModal1');
    }

    saveCommodityToCommonCritData() {
        this.saveCommodityToCommonCritList([ this.currentSelectedRecord ]);
    }

    saveCommodityToCommonCritList(criteriaList: AmCommToCrit[]) {
        let params: AmCommToCritSaveOrUpdateRequestDTO = {
            "auditCommodityCodeToCommonCritList": criteriaList,
            "commRefNum":                         this.domain.getCurrentCommodityCodeData().commRefNum,
            "businessUnit":                       this.userData.businessUnit,
            "parentBusinessUnit":                 this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":             this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                            this.userData.loginId,
            "activateCriterias":                  true
        };
        this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#commodityCritWarningModal');
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.relationDataEdited = false;
                this.loadCommonCritList();
            }
        });
    }

    activateCommodityToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated: AmCommToCrit[] = [];
        for (let i=0; i<selectedCriterias.length; i++) {
            let criteriaObj: AmCommToCrit = {
                "amCommToCritPk":   selectedCriterias[i].amCommToCritPk,
                "critCode":         selectedCriterias[i].critCode,
                "critDesc":         selectedCriterias[i].critDesc,
                "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                "businessUnit":     selectedCriterias[i].businessUnit,
                "commRefNum":       this.domain.getCurrentCommodityCodeData().commRefNum,
                "rStatus":          "A"
            };
            criteriasToBeActivated.push(criteriaObj);
        }
        let params: AmCommToCritSaveOrUpdateRequestDTO = {
            "auditCommodityCodeToCommonCritList": criteriasToBeActivated,
            "commRefNum":                         this.domain.getCurrentCommodityCodeData().commRefNum,
            "businessUnit":                       this.userData.businessUnit,
            "parentBusinessUnit":                 this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":             this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                            this.userData.loginId,
            "activateCriterias":                  true
        };
        this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).toPromise().then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#commodityCritWarningModal');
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
                    this.deactivateCommodityToCommonCritData();
                }
            });
    }

    deactivateCommodityToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params: AmCommToCritSaveOrUpdateRequestDTO = {
                "auditCommodityCodeToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "commRefNum":                         this.domain.getCurrentCommodityCodeData().commRefNum,
                "businessUnit":                       this.userData.businessUnit,
                "parentBusinessUnit":                 this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":             this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                            this.userData.loginId,
                "activateCriterias":                  false
            };
            this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal('#commodityCritWarningModal');
                } else {
                    this.relationDataEdited = false;
                    this.loadCommonCritList();
                }
            });
        }
    }

    addCommodityCommonCrit() {
        const newCommodityToCommonCrit: AmCommToCrit = {
            "critCode":         '',
            "critDesc":         '',
            // "critCodeOrder":    '', //this property is actually a number
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "commRefNum":       this.domain.getCurrentCommodityCodeData().commRefNum,
            "rStatus":          "A"
        };

        this.amCommodityToCommonCritListGridData.push(newCommodityToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newCommodityToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshDataGrid();
    }

    onCriteriaCodeValueChanged(e: ValueChangedEvent, options: any) {
        let value = lodash.toUpper(e.value);
        this.relationDataEdited = true;
        let currentCritCodes = this.amCommodityToCommonCritListGridData ? this.amCommodityToCommonCritListGridData.map(crit => crit.critCode) : "";
        if (currentCritCodes.includes(value) && !isNullOrEmptyZeroAsNotNull(value)) {
            this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            options.data.critCode = value;
            this.relationDataEdited = true;
        }
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.amCommodityToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.refreshMapSource();

        if (this.amCommodityToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.amCommodityToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    refreshDataGrid() {
        this.dataGrid.getGridInstance().refresh();
    }
}
