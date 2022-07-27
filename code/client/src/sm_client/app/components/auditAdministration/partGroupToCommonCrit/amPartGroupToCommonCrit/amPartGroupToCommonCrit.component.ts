// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';

import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceFormViewComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartGroupToCommonCritDomain } from '../amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritFormViewService } from './amPartGroupToCommonCrit.service';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import GridController from '../../../grid/grid.controller';
import lodash from 'lodash';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GetAmPartGroupToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAmPartGroupToCommonCritListRequestDTO.model';
import { frmtDateDetailedToDate } from 'src/sm_client/app/utils/dateUtils';
import { CommonCriteriaFindFormComponent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AmPgrpToCrit } from 'src/sm_client/app/common/dataservice/domain/amPgrpToCrit.model';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { TipDxListHelper } from '../../../tipBasicComponents/abstracts/tip-dx-list-helper';
import { ShownEvent } from 'devextreme/ui/popup';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';


@Component({
    selector: 'part-group-to-common-crit-form-view',
    templateUrl: './amPartGroupToCommonCrit.html'
})
export class PartGroupToCommonCritFormView extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonCritFormViewService: PartGroupToCommonCritFormViewService;
    dataService: DataService;
    domain: PartGroupToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newPartGroupToCommonCritRecord: AmPgrpToCrit;
    vari: any[];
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
    queryInactiveCriterias: any;
    currentSelectedRecord: AmPgrpToCrit;
    oldData: AmPgrpToCrit;
    gridDataCopyBeforeInserting: AmPgrpToCrit[];
    commonCritDescription: string;
    commonCritCode: string;
    locationGridKey: any;
    oldRecord: AmPgrpToCrit;
    mapSource: DataSource<any, any>;

    constructor(partGroupToCommonCritFormViewService: PartGroupToCommonCritFormViewService, dataService: DataService,
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("partGroupToCommonCritFormView", dataService, uiRouter, partGroupToCommonCritDomain, tipSharedService);

        this.partGroupToCommonCritFormViewService = partGroupToCommonCritFormViewService;
        this.domain = partGroupToCommonCritDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.originalGridData = [];
        this.amPartGroupToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.relationDataEdited = false;
        this.gridcanupdate = !this.domain.isViewOnly();
        this.loadCommonCritList();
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
        this.partGuoupToCommCritRelationGridHelper = new GridHelper(this.dataService, this.partGuoupToCommCritRelationGridContainer, 
                this.partGuoupToCommCritRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadCommonCritList();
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.loadCommonCritList();
    }


    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        let currentPartGroupCode = this.domain.currentSelectedRecord;
        if (currentPartGroupCode) {
            let params : GetAmPartGroupToCommonCritListRequestDTO = {
                "partGroup":          currentPartGroupCode.partGroup,
                "rStatus":            "A",
                "activatedCriterias": !this.queryInactiveCriterias,
                "getAllRecords":      false,
                "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? currentPartGroupCode.businessUnit : this.userData.businessUnit,
                "queryLbu":           this.domain.usingChildren,
            };
            this.partGroupToCommonCritFormViewService.getAMPartGroupToCommonCriteriaList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.amPartGroupToCommonCritListGridData = data.partGroupToCommonCritList;
                    this.originalGridData = lodash.cloneDeep(data.partGroupToCommonCritList);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amPartGroupToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.partGuoupToCommCritRelationGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.partGroupToCommonCritFormViewService.getListGridColumns(this.vari[0]);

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
            $log.info('onContentReady', e);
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
                        $log.info('My filtered datasource', items);

                        this_.domain.partGroupCritList = items;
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
        gridConfig.rowDragging = {
            allowReordering: !this.domain.isViewOnly(),
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
        };

        // gridConfig['onRowPrepared'] = (e) => {
        //     $log.info('rowPrepared', e);
        //     if (e.rowType != 'data')
        //         return;
        //     e.rowElement.addClass('myRow').data('keyValue', e.key);
        // };

        //let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'critCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.critCode) {
        //                     container.append(`${options.data.critCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.domain.isViewOnly()) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.critCode,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         // "onValueChanged": (e) => {
        //                         //     options.setValue(e.value);
        //                         //     this.relationDataEdited = true;
        //                         // },
        //                         "onFocusOut": (e) => {
        //                             let value = e.component.option('value').toUpperCase();
        //                             if (this.domain.currentSelectedRecord.critCode != value) {
        //                                 const currentCritCodes = this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
        //                                 if (currentCritCodes.includes(value)) {
        //                                     this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
        //                                     angular.element('#partGroupCritWarningModal').modal('show');
        //                                 } else {
        //                                     options.data.critCode = value;
        //                                     this.relationDataEdited = true;
        //                                 }
        //                             }
        //                         }
        //                     });
        //                 if (options.data.businessUnit == this.userData.businessUnit && !this.domain.isViewOnly()) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //     });
        // };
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
            $log.info('onEditorPreparing', e);
            if (e.dataField == "critCode" && e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    const currentCritCodes = this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                    if (currentCritCodes.includes(args.value)) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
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

    // initDragging($gridElement,self) {
    //     $gridElement.find('.myRow').draggable({
    //         "cursor": "move",
    //         "helper": 'clone',
    //         "start":  function(event, ui) {
    //             var $originalRow = $(self),
    //                 $clonedRow = ui.helper;
    //             var $originalRowCells = $originalRow.children(),
    //                 $clonedRowCells = $clonedRow.children();
    //             for (var i = 0; i < $originalRowCells.length; i++)
    //                 $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
    //             $clonedRow
    //                 .width($originalRow.width())
    //                 .addClass('drag-helper');
    //         }
    //     });
    //     $gridElement.find('.myRow').droppable({
    //         "drop": function(event, ui) {
    //             let draggingRowKey = ui.draggable.data("keyValue");
    //             let targetRowKey = $(event.target).data("keyValue");
    //             let draggingIndex = null;
    //             let targetIndex = null;
    //             draggingIndex = this.amPartGroupToCommonCritListGridData.indexOf(draggingRowKey);
    //             targetIndex = this.amPartGroupToCommonCritListGridData.indexOf(targetRowKey);
    //             let draggingSequence = null;
    //             let targetSequence = null;
    //             draggingSequence = draggingRowKey.critCodeOrder;
    //             targetSequence = targetRowKey.critCodeOrder;
    //             var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
    //             var moveTo = lodash.cloneDeep(this.amPartGroupToCommonCritListGridData[targetIndex]);
    //             const changedCriterias = [];
    //             for (var dataIndex = 0; dataIndex < this.amPartGroupToCommonCritListGridData.length; dataIndex++) {
    //                 if ((this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
    //                     this.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
    //                     changedCriterias.push(this.amPartGroupToCommonCritListGridData[dataIndex]);
    //                 }
    //             }
    //             this.amPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
    //             this.amPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
    //             changedCriterias.push(this.amPartGroupToCommonCritListGridData[targetIndex]);
    //             changedCriterias.push(this.amPartGroupToCommonCritListGridData[draggingIndex]);
    //             $gridElement.dxDataGrid("instance").refresh();
    //             $gridElement.dxDataGrid("instance").repaint();
    //             this.saveAMPartGroupToCommonCritList(changedCriterias);
    //         }
    //     });
    // }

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
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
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
        this.currentSelectedRecord.dateModified = frmtDateDetailedToDate(this.currentSelectedRecord.dateModified, true);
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
            let params = {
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
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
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

    onCommCritValueChanged(e: ValueChangedEvent,options) {
		options.data.critCode = lodash.toUpper(e.value);
        this.currentSelectedRecord.critCode = lodash.cloneDeep(options.data.critCode);
        this.relationDataEdited = true;
	}
}
