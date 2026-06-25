import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../../baseComponent.controller';
import { isNullOrEmptyZeroAsNotNull, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartGroupToCommonCritDomain } from '../amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritFormViewService } from './amPartGroupToCommonCrit.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GetAmPartGroupToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAmPartGroupToCommonCritListRequestDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate } from 'src/sm_client/app/utils/dateUtils';
import { CommonCriteriaFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AmPgrpToCrit } from 'src/sm_client/app/common/dataservice/domain/amPgrpToCrit.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { ColumnEditCellTemplateData, RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { AmPartGroupToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amPartGroupToCritSaveOrUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'part-group-to-common-crit-form-view',
    templateUrl: './amPartGroupToCommonCrit.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    CommonModule,
    DxTextBoxModule,
    TipAttributeDirectivesModule,
    GridComponent,
    CommonCriteriaFindFormComponent
  ]
})
export class PartGroupToCommonCritFormView extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonCritFormViewService: PartGroupToCommonCritFormViewService;
    angularDataService: AngularDataService;
    domain: PartGroupToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newPartGroupToCommonCritRecord: AmPgrpToCrit;
    readOnly: boolean;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent : CommonCriteriaFindFormComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    originalGridData: AmPgrpToCrit[];
    amPartGroupToCommonCritListGridData: AmPgrpToCrit[];
    commonCritListGridData: AmPgrpToCrit[];
    relatedCriteriaCodeList: AmPgrpToCrit[];
    relationDataEdited: boolean;
    gridcanupdate: boolean;
    partGuoupToCommCritRelationGridConfig: TipGridConfig<GetAmPartGroupToCommonCritListRequestDTO>;
    partGuoupToCommCritRelationGridHelper: GridHelper;
    partGuoupToCommCritRelationGridContainer: string;
    partGuoupToCommCritRelationGridGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    relationNewRecord: boolean;
    multiSelectCommonCritFindForm: boolean;
    queryInactiveCriterias: boolean = false;
    currentSelectedRecord: AmPgrpToCrit;
    oldData: AmPgrpToCrit;
    gridDataCopyBeforeInserting: AmPgrpToCrit[];
    commonCritDescription: string;
    commonCritCode: string;
    locationGridKey: AmPgrpToCrit;
    oldRecord: AmPgrpToCrit;
    mapSource: DataSource<AmPgrpToCrit, AmPgrpToCrit>;
    private loadRequestId: number = 0;

    constructor(partGroupToCommonCritFormViewService: PartGroupToCommonCritFormViewService, angularDataService: AngularDataService,
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupToCommonCritFormView", angularDataService, navigationService, partGroupToCommonCritDomain, tipSharedService, router);

        this.partGroupToCommonCritFormViewService = partGroupToCommonCritFormViewService;
        this.domain = partGroupToCommonCritDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.originalGridData = [];
        this.amPartGroupToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.relationDataEdited = false;
        this.gridcanupdate = !this.domain.isViewOnly();
        this.partGuoupToCommCritRelationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_TO_COMMON_CRIT_RELATION_GRID_CONTAINER;
        this.partGuoupToCommCritRelationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_TO_COMMON_CRIT_RELATION_GRID_GENERIC_NAME;
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.amPartGroupToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.partGuoupToCommCritRelationGridConfig = this.getListGridConfigs();
        this.partGuoupToCommCritRelationGridHelper = new GridHelper(this.angularDataService, this.partGuoupToCommCritRelationGridContainer, 
                this.partGuoupToCommCritRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadCommonCritList();
    }

    cleanup(eventType, transitionInfo?) {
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        this.amPartGroupToCommonCritListGridData = [];
        // Bug 2675691: Clear stale dxDataGrid selection state from the previously
        // displayed Part Group before binding the empty data source. Without this,
        // selectedRowKeys/focusedRowKey continue to point at the previous PG's row,
        // so the `–` (delete) button fires a confirmation dialog on what looks like
        // an empty grid for a row the user never selected.
        this.currentSelectedRecord = null;
        const gridInstance = this.dataGrid?.getGridInstance();
        if (gridInstance) {
            gridInstance.clearSelection();
            gridInstance.option('focusedRowKey', null);
            gridInstance.option('dataSource', this.amPartGroupToCommonCritListGridData);
        }
        let currentPartGroupCode = this.domain.currentSelectedRecord;
        if (currentPartGroupCode) {
            const requestId = ++this.loadRequestId;
            let params : GetAmPartGroupToCommonCritListRequestDTO = {
                "partGroup":          currentPartGroupCode.partGroup,
                "rStatus":            "A",
                "activatedCriterias": !this.queryInactiveCriterias,
                "getAllRecords":      true,
                "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? currentPartGroupCode.businessUnit : this.userData.businessUnit,
                "queryLbu":           this.domain.queryData.usingChildren,
            };
            this.partGroupToCommonCritFormViewService.getAMPartGroupToCommonCriteriaList(params).subscribe(data => {
                if (requestId !== this.loadRequestId) return;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    // Bug 2675691: Replace the data source by reference (not by mutating
                    // the existing array's length+push) and re-bind via option(...) so
                    // dxDataGrid repaints reliably on slower environments (PRD) where
                    // refresh() alone was not enough to render the loaded rows.
                    const newData = data.partGroupToCommonCritList || [];
                    this.amPartGroupToCommonCritListGridData = newData;
                    this.originalGridData = lodash.cloneDeep(this.amPartGroupToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    const grid = this.dataGrid.getGridInstance();
                    grid.option('dataSource', this.amPartGroupToCommonCritListGridData);
                    grid.refresh();
                    if (this.amPartGroupToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    } else {
                        this.currentSelectedRecord = null;
                    }
                }
            });
        }
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.partGuoupToCommCritRelationGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.partGroupToCommonCritFormViewService.getListGridColumns(this.lang());

        gridConfig['height'] = 500;

        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isViewOnly(),
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let dataGrid = this.dataGrid.getGridInstance();
            let lastSelectedRow = this.domain.currentSelectedRecord;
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
            this.domain.partGroupCritList = (this.mapSource.store() as any)._array.slice();
            // dataGrid.filter(filter);
            let this_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .then(function (items) {
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);

                        this_.domain.partGroupCritList = items;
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
        gridConfig.rowDragging = {
            allowReordering: !this.domain.isViewOnly(),
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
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
            if (e.dataField == "critCode" && e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    const currentCritCodes = this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                    if (currentCritCodes.includes(args.value)) {
                        this.warningMessage = this.lang().DUPLICATE_CRITERIA_EXISTS;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        e.row.data.critCode = args.value;
                        this.relationDataEdited = true;
                    }
                };
            }

            if (e.dataField == 'critCodeOrder' && e.row && e.row.rowType == 'data') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    this.relationDataEdited = true;
                };
            }
        };
        return gridConfig;
    }

    onReorderTask(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.amPartGroupToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.amPartGroupToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.amPartGroupToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.amPartGroupToCommonCritListGridData[targetIndex];
        let draggingSequence = null;
        let targetSequence = null;
        draggingSequence = draggingRowKey.critCodeOrder;
        targetSequence = targetRowKey.critCodeOrder;
        var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
        var moveTo = lodash.cloneDeep(this.amPartGroupToCommonCritListGridData[targetIndex]);
        const changedCriterias = [];
        for (var dataIndex = 0; dataIndex < this.amPartGroupToCommonCritListGridData.length; dataIndex++) {
            if ((this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                changedCriterias.push(this.amPartGroupToCommonCritListGridData[dataIndex]);
            }
        }
        this.amPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.amPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        changedCriterias.push(this.amPartGroupToCommonCritListGridData[targetIndex]);
        changedCriterias.push(this.amPartGroupToCommonCritListGridData[draggingIndex]);
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        this.saveAMPartGroupToCommonCritList(changedCriterias);
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amPartGroupToCommonCritListGridData);
        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindFormComponent.showFindForm('AM', this.multiSelectCommonCritFindForm);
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
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.amPartGroupToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        this.commonCriteriaFindFormComponent.showFindForm('AM', this.multiSelectCommonCritFindForm);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.lang().DUPLICATE_CRITERIA_EXISTS;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.partGroup = this.domain.currentSelectedRecord.partGroup;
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
                        "partGroup":        this.domain.currentSelectedRecord.partGroup,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveAMPartGroupToCommonCritList(newCriterias);
            }
        }
    }

    saveAMPartGroupToCommonCritData() {
        this.currentSelectedRecord.whoModified = this.userData.loginId;
        this.currentSelectedRecord.dateModified = null;
        this.currentSelectedRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.currentSelectedRecord.dateModified, true);
        this.saveAMPartGroupToCommonCritList([ this.currentSelectedRecord ]);
    }

    saveAMPartGroupToCommonCritList(criteriaList) {
        let params = {
            "auditPgrpToCommonCritList": criteriaList,
            "partGroup":                 this.domain.currentSelectedRecord.partGroup,
            "businessUnit":              this.userData.businessUnit,
            "parentBusinessUnit":        this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                   this.userData.loginId,
            "activateCriterias":         true
        };
        this.partGroupToCommonCritFormViewService.saveAMPartGroupToCommonCritData(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.loadCommonCritList();
            }
        });
    }

    activatePartGroupToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = [];
        if (selectedCriterias && selectedCriterias.length > 0) {
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj = {
                    "amAuditToCritPk":  selectedCriterias[i].amCommToCritPk,
                    "critCode":         selectedCriterias[i].critCode,
                    "critDesc":         selectedCriterias[i].critDesc,
                    "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                    "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                    "businessUnit":     selectedCriterias[i].businessUnit,
                    "partGroup":        this.domain.currentSelectedRecord.partGroup,
                    "rStatus":          "A"
                };
                criteriasToBeActivated.push(criteriaObj);
            }
            let params : AmPartGroupToCritSaveOrUpdateRequestDTO = {
                "auditPgrpToCommonCritList": criteriasToBeActivated,
                "partGroup":                 this.domain.currentSelectedRecord.partGroup,
                "businessUnit":              this.userData.businessUnit,
                "parentBusinessUnit":        this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                   this.userData.loginId,
                "activateCriterias":         true
            };
            this.partGroupToCommonCritFormViewService.saveAMPartGroupToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        // Bug 2675691: Don't prompt to delete when the grid has no rows or nothing
        // is selected. Even with the loadCommonCritList() selection clear in place,
        // this guards against any future code path that could leave currentSelectedRecord
        // out of sync with the visible grid.
        if (!this.currentSelectedRecord || this.amPartGroupToCommonCritListGridData.length === 0) {
            return;
        }
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "auditPgrpToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "partGroup":                 this.domain.currentSelectedRecord.partGroup,
                "businessUnit":              this.userData.businessUnit,
                "parentBusinessUnit":        this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                   this.userData.loginId,
                "activateCriterias":         false
            };
            this.partGroupToCommonCritFormViewService.saveAMPartGroupToCommonCritData(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addPartGroupCommonCrit() {
        let currentDate = new Date();
        const newPartGroupToCommonCrit = {
            "critCode":           '',
            "critDesc":           '',
            "passFailedRequired": false,
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "partGroup":          this.domain.currentSelectedRecord.partGroup,
            "whoModified":        this.userData.loginId,
            "dateModified":       (currentDate.getMonth() + 1) + '/' +  currentDate.getDate() + '/' + currentDate.getFullYear()

        };
        this.amPartGroupToCommonCritListGridData.push(newPartGroupToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.amPartGroupToCommonCritListGridData.length - 1]);
        this.dataGrid.getGridInstance().refresh();
    }

    rowCancelChanges() {
        this.amPartGroupToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();
        if (this.amPartGroupToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.amPartGroupToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    onCommCritValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let value = lodash.toUpper(e.value);
        let currentCritCodes = this.amPartGroupToCommonCritListGridData ? this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode) : "";
        if (currentCritCodes.includes(value) && !isNullOrEmptyZeroAsNotNull(value)) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CRITERIA_EXISTS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            options.data.critCode = value;
            this.relationDataEdited = true;
        }
    }
}
