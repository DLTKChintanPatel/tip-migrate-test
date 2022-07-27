// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { AmAuditTypeToCommonCritService } from './amAuditTypeToCommonCrit.service';
import { AmAuditTypeToCommonRelationDomain } from '../amAuditTypeToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { GenericCodeMaintenanceFormViewComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { AuditTypeCommCritSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypeCommCritSaveRequestDTO.model';
import { AuditTypeCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypeCommonCritRequestDTO.model';
import DataSource from 'devextreme/data/data_source';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AmCommCrit } from '../../../../common/dataservice/domain/amCommCrit.model';
import { AmAuditToCrit } from 'src/sm_client/app/common/dataservice/domain/amAuditToCrit.model';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';

@Component({
    selector: 'am-audit-type-to-common-crit',
    templateUrl: './amAuditTypeToCommonCrit.html'
})
export class AmAuditTypeToCommonCrit extends BaseComponentController implements OnInit, OnDestroy {
    amAuditTypeToCommonCritService: AmAuditTypeToCommonCritService;
    dataService: DataService;
    domain: AmAuditTypeToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];
    readOnly: boolean;

    amAuditTypeToCommonCritGridContainer: string = GRID_CONTAINERS_GENERIC_NAMES.AM_AUDIT_TYPE_TO_COMMON_CRIT_GRID_CONTAINER;
    amAuditTypeToCommonCritGridGenericName: string = GRID_CONTAINERS_GENERIC_NAMES.AM_AUDIT_TYPE_TO_COMMON_CRIT_GRID_GENERIC_NAME;
    gridListConfig: TipGridConfig<AmAuditToCrit>;
    gridListHelper: GridHelper;
    amAuditTypeToCommonCritListGridData: AmAuditToCrit[] = [];

    queryInactiveCriterias: boolean = false;
    originalCommonCritGridData: AmAuditToCrit[] = [];
    selectedRelationRecord: AmAuditToCrit;
    gridDataCopyBeforeInserting: AmAuditToCrit[] = [];
    relationDataEdited: boolean = false;
    relationNewRecord: boolean = false;
    multiSelectCommonCritFindForm: boolean = false;
    mapSource: any;
    commonCritGridKey: AmAuditToCrit;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent: CommonCriteriaFindFormComponent;

    constructor(amAuditTypeToCommonCritService: AmAuditTypeToCommonCritService, dataService: DataService,
        amAuditTypeToCommonRelationDomain: AmAuditTypeToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("amAuditTypeToCommonCrit", dataService, uiRouter, amAuditTypeToCommonRelationDomain, tipSharedService);

        this.amAuditTypeToCommonCritService = amAuditTypeToCommonCritService;
        this.domain = amAuditTypeToCommonRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.refreshMapSource();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadCommonCritList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.dataService, this.amAuditTypeToCommonCritGridContainer, 
            this.amAuditTypeToCommonCritGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData () {
        this.gridListConfig = this.getAuditTypeToCommonCritGridConfig();
        this.loadCommonCritList();
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.amAuditTypeToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() { //TODO:
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        let currentAuditTypeCode = this.domain.currentSelectedRecord;
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        if (currentAuditTypeCode) {
            let params: AuditTypeCommonCritRequestDTO = {
                "auditTypeCode":      currentAuditTypeCode.auditTypeCode,
                "rStatus":            "A",
                "activatedCriterias": !this.queryInactiveCriterias,
                "getAllRecords":      false,
                "queryLbu":           this.domain.queryData.usingChildren,
                "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? currentAuditTypeCode.businessUnit : this.userData.businessUnit,
            };
            this.amAuditTypeToCommonCritService.getAuditTypeToCommonCriteriaList(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.amAuditTypeToCommonCritListGridData = lodash.get(data, 'auditTypeToCommonCritList', []);
                    this.originalCommonCritGridData = lodash.cloneDeep(this.amAuditTypeToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amAuditTypeToCommonCritListGridData.length) {
                        this.selectedRelationRecord = this.amAuditTypeToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getAuditTypeToCommonCritGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amAuditTypeToCommonCritGridContainer);
        gridConfig.columns = this.amAuditTypeToCommonCritService.getAuditTypeToCommonCritListGridColumns(this.vari[0]);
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

        gridConfig.rowDragging = {
            allowReordering: !this.domain.isViewOnly(),
            onReorder: this.initDragging.bind(this),
            showDragIcons: false
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let lastSelectedRow = this.selectedRelationRecord;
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
            // this.domain.auditTypeCritList = this.mapSource.store()._array;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done((items) => {
                        $log.info('My filtered datasource', items);
                        // self_.domain.auditTypeCritList = items;
                    });
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.selectedRelationRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (e) => {
            if ((this.selectedRelationRecord != e.data && this.relationDataEdited) 
                || (e.data.businessUnit != this.userData.businessUnit)){
                e.cancel = true;
            } else {
                this.selectedRelationRecord = e.data;
                this.changeSelectedRow();
                e.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.critCodeOrder = args.value;
                    this.relationDataEdited = true;
                };
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelationRecord], false);
    }

    initDragging(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.amAuditTypeToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.amAuditTypeToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.amAuditTypeToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.amAuditTypeToCommonCritListGridData[targetIndex];
        const draggingSequence = draggingRowKey.critCodeOrder;
        const targetSequence = targetRowKey.critCodeOrder;
        
        let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
        let moveTo = lodash.cloneDeep(this.amAuditTypeToCommonCritListGridData[targetIndex]);

        const changedCriterias: AmAuditToCrit[] = [];
        for (let dataIndex = 0; dataIndex < this.amAuditTypeToCommonCritListGridData.length; dataIndex++) {
            if ((this.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) 
                && (this.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) 
            {
                this.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                changedCriterias.push(this.amAuditTypeToCommonCritListGridData[dataIndex]);
            }
        }
        this.amAuditTypeToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.amAuditTypeToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        changedCriterias.push(this.amAuditTypeToCommonCritListGridData[targetIndex]);
        changedCriterias.push(this.amAuditTypeToCommonCritListGridData[draggingIndex]);
        this.saveAuditTypeToCommonCritList(changedCriterias);
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amAuditTypeToCommonCritListGridData);
        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindFormComponent.showFindForm('AM', true);
    }

    openCommonCritGridFindForm(index: number) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.commonCritGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.selectedRelationRecord != this.commonCritGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amAuditTypeToCommonCritListGridData);
        this.multiSelectCommonCritFindForm = false;
        this.commonCriteriaFindFormComponent.showFindForm('AM', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias: CommonCriteriaFindFormEvent) {
        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CRITERIA_EXISTS"), MESSAGE_DIALOG_BOX.OK);
            } else if (!this.multiSelectCommonCritFindForm) {
                this.commonCritGridKey.critCode = selectedCriterias[0].critCode;
                this.commonCritGridKey.critDesc = selectedCriterias[0].critDesc;
                this.commonCritGridKey.critCodeOrder = (selectedCriterias[0] as AmCommCrit).critCodeOrder;
                this.commonCritGridKey.businessUnit = this.userData.businessUnit;
                this.commonCritGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.commonCritGridKey.rStatus = 'A';
                this.commonCritGridKey.auditTypeCode = this.domain.currentSelectedRecord.auditTypeCode;
                this.relationDataEdited = true;
            } else {
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj: AmAuditToCrit = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    (selectedCriterias[i] as AmCommCrit).critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "auditTypeCode":    this.domain.currentSelectedRecord.auditTypeCode,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }
                this.saveAuditTypeToCommonCritList(newCriterias);
            }
        }
    }

    hasDuplicateCritCode() {
        const currentCritCodes = this.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode);
        return (new Set(currentCritCodes)).size !== currentCritCodes.length;
    }

    saveAuditTypeToCommonCritData() {
        if (this.hasDuplicateCritCode()) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CRITERIA_EXISTS"), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.saveAuditTypeToCommonCritList([ this.selectedRelationRecord ]);
        }
    }

    saveAuditTypeToCommonCritList(criteriaList: AmAuditToCrit[]) {
        let params: AuditTypeCommCritSaveRequestDTO = {
            "auditAuditTypeToCommonCritList": criteriaList,
            "auditTypeCode":                  this.domain.currentSelectedRecord.auditTypeCode,
            "loginId":                        this.userData.loginId,
            "activateCriterias":              true
        };
        this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.loadCommonCritList();
            }
        });
    }

    activateAuditTypeToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated: AmAuditToCrit[] = [];
        if (selectedCriterias && selectedCriterias.length > 0) {
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj: AmAuditToCrit = {
                    "amAuditToCritPk":  selectedCriterias[i].amCommToCritPk,
                    "critCode":         selectedCriterias[i].critCode,
                    "critDesc":         selectedCriterias[i].critDesc,
                    "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                    "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                    "businessUnit":     selectedCriterias[i].businessUnit,
                    "auditTypeCode":    this.domain.currentSelectedRecord.auditTypeCode,
                    "rStatus":          "A"
                };
                criteriasToBeActivated.push(criteriaObj);
            }
            let params: AuditTypeCommCritSaveRequestDTO = {
                "auditAuditTypeToCommonCritList": criteriasToBeActivated,
                "auditTypeCode":                  this.domain.currentSelectedRecord.auditTypeCode,
                "loginId":                        this.userData.loginId,
                "activateCriterias":              true
            };
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateAuditTypeToCommonCritData();
                }
            });
    }

    deactivateAuditTypeToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params: AuditTypeCommCritSaveRequestDTO = {
                "auditAuditTypeToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "auditTypeCode":                  this.domain.currentSelectedRecord.auditTypeCode,
                "loginId":                        this.userData.loginId,
                "activateCriterias":              false
            };
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addAuditTypeCommonCrit() {
        let newAuditTypeToCommonCrit: AmAuditToCrit = {
            "critCode":           '',
            "critDesc":           '',
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "auditTypeCode":      this.domain.currentSelectedRecord.auditTypeCode,
        };
        this.amAuditTypeToCommonCritListGridData.push(newAuditTypeToCommonCrit);
        this.refreshMapSource();
        this.selectedRelationRecord = newAuditTypeToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.dataGrid.getGridInstance().refresh();
    }

    rowCancelChanges() {
        this.amAuditTypeToCommonCritListGridData = lodash.cloneDeep(this.originalCommonCritGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();

        if (this.amAuditTypeToCommonCritListGridData.length) {
            this.selectedRelationRecord = this.amAuditTypeToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    onCriteriaCodeValueChanged(e: ValueChangedEvent, options) {
        options.data.critCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;
	}

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || (this.selectedRelationRecord && this.userData.businessUnit != this.selectedRelationRecord.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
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
