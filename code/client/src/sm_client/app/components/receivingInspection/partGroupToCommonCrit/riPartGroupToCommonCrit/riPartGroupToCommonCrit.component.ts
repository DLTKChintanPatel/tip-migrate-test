// LINT_TAG 42894159358D796C5654AF363D32C2B3030354B45B085DA116C8C025FE5A4400
'use strict';
import $log from 'hlog';
import { getGridInstance } from '../../../grid/grid.controller';
import { RiPgrpToComCritDTO } from "../../../../common/dataservice/dto/riPgrpToComCritDTO.model";
import DataService from "../../../../common/dataservice/dataService";
import {UIRouter} from "@uirouter/angular";
import {RiPartGroupToCommonCritService} from "./riPartGroupToCommonCrit.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import lodash from "lodash";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import BaseComponentController from "../../../baseComponent.controller";
import {WarehouseFindFormComponent} from "../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {CommonCriteriaFindFormComponent} from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import {RowDraggingReorderEvent} from "devextreme/ui/data_grid";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";
import {ValueChangedEvent} from "devextreme/ui/text_box";
import {isNullOrEmpty, isObjectNullOrEmpty} from "../../../../utils/objectUtils";

@Component({
    selector: 'ri-part-group-to-common-crit',
    templateUrl: './riPartGroupToCommonCrit.html'
})

export class RiPartGroupToCommonCrit extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{

    domain : PartGroupToCommonRelationDomain;
    dataService : DataService;
    uiRouter : UIRouter;
    vari:any;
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
    constructor(riPartGroupToCommonCritService: RiPartGroupToCommonCritService, dataService: DataService, ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService, @Inject('$rootScope') rootScope: any) {
        super('riPartGroupToCommonCrit', dataService, uiRouter, ripartgrouptocommonrelationdomain, tipSharedService);
        super.activate();

        this.riPartGroupToCommonCritListGridContainer = 'riPartGroupToCommonCritListGridContainer';
        this.riPartGroupToCommonCritListGenericName = 'riPartGroupToCommonCritListGenericName'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.riPartGroupToCommonCritService = riPartGroupToCommonCritService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.isScreenReadOnly = this.domain.accessType != 'E';
        this.originalGridData = [];
        this.domain.riPartGroupToCommonCritListGridData = [];
        this.domain.currentSelectedRecord = null;

        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        this.subscribeToEventQueueService(this.domain, "PART_GROUP_RECORD_CHANGED", (event) => {
            self.loadCommonCritList()
        });
    }


    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.riPGCritGridHelper = new GridHelper(this.dataService,this.riPartGroupToCommonCritListGridContainer, this.riPartGroupToCommonCritListGenericName, this.dataGrid.getGridInstance());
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
                    //this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.domain.riPartGroupToCommonCritListGridData.length) {
                        this.domain.currentSelectedRecord = this.domain.riPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                    this.dataGrid.getGridInstance().refresh();
                    this.dataGrid.getGridInstance().repaint();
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
        gridConfig['columns'] = this.riPartGroupToCommonCritService.getPartGroupToCommonCritListGridColumns(this.vari[0]);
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
            //e.component.beginUpdate();
            superOnContentReady(e);
            $log.info('onContentReady', e);
            this.riPGCritGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.riPGCritGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
           this.domain.partGroupToCommonRelationGridState = e.component.state();
            //e.component.endUpdate();
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.relationDataEdited) {
                this.domain.currentSelectedRecord = e.data;
            }
            this.changeSelectedRow();
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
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
            $log.info('onEditorPreparing', e);
            if (e.dataField == "critCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    const currentCritCodes = this.originalGridData.map(crit => crit.critCode);
                    if (currentCritCodes.includes(args.value)) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        e.row.data.critCode = args.value;
                        self.relationDataEdited = true;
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
       // let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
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
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData() {
        //let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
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
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        //this.refreshMapSource();
        this.domain.currentSelectedRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.domain.riPartGroupToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        //this.refreshMapSource();
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();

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
        const currentCritCodes = this.originalGridData.map(crit => crit.critCode);
        if (currentCritCodes.includes(value)) {
            this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                options.data.critCode = value;
                this.relationDataEdited = true;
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



    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }
}

