'use strict';
import BaseComponentController from "../../baseComponent.controller";
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import {OperationToCommonCritService} from "./operationToCommonCrit.service";
import {OperationToCommonRelationDomain} from "../operationToCommonRelation.domain";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {OperationCodeToCommonCriteriaResponseListDTO} from "src/sm_client/app/common/dataservice/dto/OperationCodeToCommonCriteriaResponseListDTO.model";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
//import {OperationCodeToCommonCriteriaResponseDTO} from "src/sm_client/app/common/dataservice/dto/OperationCodeToCommonCriteriaResponseDTO.model";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {CommonCriteriaFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
//import DevExpress from "devextreme";
import ValueChangedEvent = DevExpress.ui.dxAutocomplete.ValueChangedEvent;
import {OperationCodeToCommonCriteriaResponseDTO} from "src/sm_client/app/common/dataservice/dto/OperationCodeToCommonCriteriaResponseDTO.model";
import DevExpress from "devextreme";
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'operation-to-common-criteria',
    templateUrl: './operationToCommonCrit.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        CommonCriteriaFindFormComponent,
        WarehouseFindFormComponent,
        DxTextBoxModule
    ],
})
export class OperationToCommonCrit extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    operationToCommonCritListGridContainer: string;
    operationToCommonCritListGridGenericName: string;
    operationToCommonCritService: OperationToCommonCritService;
    gridcanupdate: boolean;
    relationDataEdited: boolean;
    screenIsViewOnly: boolean;
    domain: OperationToCommonRelationDomain;
    queryInactiveCriterias: boolean;
    operationToCommonCritGridHelper: GridHelper;
    relationNewRecord:boolean;
    originalGridData: OperationCodeToCommonCriteriaResponseDTO[];
    locationGridKey: OperationCodeToCommonCriteriaResponseDTO;
    oldRecord: OperationCodeToCommonCriteriaResponseDTO;
    oldData: OperationCodeToCommonCriteriaResponseDTO;
    commonCritCode: string;
    commonCritDescription: string;
    multiSelectCommonCritFindForm: boolean;
    gridDataCopyBeforeInserting: OperationCodeToCommonCriteriaResponseDTO[];
    operationToCommonCritGridDataSource: TipGridDataSource<OperationCodeToCommonCriteriaResponseDTO>;
    operationToCommonCritListGridConfig: TipGridConfig<OperationCodeToCommonCriteriaResponseDTO>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(e);
    }
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set CommonCriteriaFindFormInit(e: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(e);
    }

    constructor(operationToCommonCritService: OperationToCommonCritService, operationtocommonrelationdomain: OperationToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('operationToCommonCrit', tipSharedService.tipHelpModalService.angularDataService, tipSharedService.navigationService, operationtocommonrelationdomain, tipSharedService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.operationToCommonCritService = operationToCommonCritService;
        this.domain = operationtocommonrelationdomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.operationToCommonCritListGridContainer = 'operationToCommonCritListGridContainer';
        this.operationToCommonCritListGridGenericName = 'operationToCommonCritListGridGenericName';
        this.userData = this.angularDataService.getUser().getUserData();
        this.queryInactiveCriterias = false;
        if (this.domain.accessType == "E") {
            this.screenIsViewOnly = false;
        } else {
            this.screenIsViewOnly = true;
        }

        this.gridcanupdate = !this.screenIsViewOnly;
        this.relationDataEdited = false;
        this.subscribeToEventQueueService(this.domain, "OPERATION_RECORD_CHANGED", (event) => {
            this.loadOpToCritList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.operationToCommonCritGridHelper =  new GridHelper(this.angularDataService,this.operationToCommonCritListGridContainer,
                                              this.operationToCommonCritListGridGenericName, this.dataGrid.getGridInstance());

        this.operationToCommonCritGridDataSource = new TipGridDataSource(
            this.domain.getOriginalOperationToCommonCritGridList.bind(this.domain),
            this.domain.getCurrentOperationToCommonCritGridList.bind(this.domain),
            this.domain.getCurrentOperationToCommonCritGridData.bind(this.domain),
            this.domain.getCurrentOperationToCommonCritRecordIndex.bind(this.domain),
            this.domain.setCurrentOperationToCommonCritGridList.bind(this.domain),
            this.domain.setCurrentOperationToCommonCritGridData.bind(this.domain),
            this.domain.setCurrentOperationToCommonCritRecordIndex.bind(this.domain)
        );
        this.operationToCommonCritListGridConfig = this.getOperationToCommonCritGridConfig();
        this.loadOpToCritList();
    }

    getActiveInactiveCriterias() {
        this.loadOpToCritList();
    }

    loadOpToCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        if ( this.domain.currentSelectedOperationRecord ) {
            let params = {
                "operation":    this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.operationToCommonCritService.getOperationToCommonCriteriaList( params ).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.operationToCommonCritListGridData = data.criteriaList;
                    for (let item of this.domain.operationToCommonCritListGridData) {
                        item.critDesc = item.description;
                    }
                    this.originalGridData = lodash.cloneDeep(this.domain.operationToCommonCritListGridData);
                    this.operationToCommonCritGridDataSource.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.domain.operationToCommonCritListGridData.length) {
                        this.domain.operationToCriteriaCurrentRecord = this.domain.operationToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                    this.operationToCommonCritGridDataSource.refreshMapSource();
                }
            });
        }
    }

    getOperationToCommonCritGridConfig() {
        const self = this;
        let gridConfig = GridComponent.getGridDefaultConfig<OperationCodeToCommonCriteriaResponseDTO>(this.operationToCommonCritListGridContainer)
        gridConfig['columns'] = this.operationToCommonCritService.getOperationToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.screenIsViewOnly,
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);

            this.operationToCommonCritGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.operationToCommonCritGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (!this.relationDataEdited) {
                this.domain.operationToCriteriaCurrentRecord = e.data;
            }
            this.changeSelectedRow();
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }

            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        gridConfig.onEditingStart = (row) => {
            this.domain.operationToCriteriaCurrentRecord = row.data;
            this.oldData = lodash.cloneDeep(this.domain.operationToCriteriaCurrentRecord);
            this.changeSelectedRow();
            if (this.domain.operationToCriteriaCurrentRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                row.cancel = false;
            }
            if (row.column && row.column.dataField && (row.column.dataField == 'revisedBy' || row.column.dataField == 'dateRevised' || row.column.dataField == 'originatingBusinessUnit' ||
            row.column.dataField == 'businessUnit' || row.column.dataField == 'critDesc')) {
                row.cancel = true;
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.operationToCriteriaCurrentRecord as any[], false);
    }

    oneIfNull(x) {
        if (x === null || x === undefined || x === '') {
            return 1;
        } else {
            return x;
        }
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = this.dataGrid.getGridInstance();
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.domain.operationToCriteriaCurrentRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.domain.operationToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;

        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("IP", false );
        });
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {

        if (!this.multiSelectCommonCritFindForm) {
            this.locationGridKey.criteriaCode = selectedCriterias[0].critCode;
            this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
            // this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
            this.locationGridKey.businessUnit = this.userData.businessUnit;
            this.locationGridKey.originatingBusinessUnit = selectedCriterias[0].businessUnit;
            this.locationGridKey.rStatus = 'A';
            this.locationGridKey.operationCode = this.domain.currentSelectedOperationRecord.operationCode;
            this.relationNewRecord = true;
            this.relationDataEdited = true;
            this.changeSelectedRow();
        } else {
            const newCriterias = [];
            const maxCritCodeOrder = this.getMaxCritCodeOrder();
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj = {
                    "criteriaCode":            selectedCriterias[i].critCode,
                    "critDesc":                selectedCriterias[i].critDesc,
                    "critCodeOrder":           maxCritCodeOrder + 1 + i,
                    "originatingBusinessUnit": selectedCriterias[i].businessUnit,
                    "businessUnit":            this.userData.businessUnit,
                    "loginId":                 this.userData.loginId,
                    "operationCode":           this.domain.currentSelectedOperationRecord.operationCode
                };
                newCriterias.push(criteriaObj);
            }

            this.saveOperationToCommonCritList(newCriterias);
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.domain.operationToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("IP", true );
        });
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    saveOperationToCommonCritData() {
        if (this.domain.operationToCriteriaCurrentRecord.criteriaCode) {
            this.saveOperationToCommonCrit(this.domain.operationToCriteriaCurrentRecord);
        } else {
            this.warningMessage = this.vari[0].INVALID_CRITERIA_CODE;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveOperationToCommonCrit(row) {
        let params = {
            "operationCode":       this.domain.currentSelectedOperationRecord.operationCode,
            "criteriaCode":        row.criteriaCode.toUpperCase(),
            "critCodeOrder":       row.critCodeOrder ? row.critCodeOrder : null,
            "warehouse":           row.warehouse ? row.warehouse : null,
            "businessUnit":        this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
            "loginId":             this.userData.loginId,
            "ipOperationToCritPk": row.ipOperationToCritPk ? row.ipOperationToCritPk : 0,
            "isNew":               row.isNew ? row.isNew : false
        };
        this.operationToCommonCritService.saveOperationToCommonCritData(params).subscribe(data =>{
            if (data.message) {
                if (data.message == "PLEASE_ENTER_VALID_OPERATION") {
                    this.warningMessage = this.getVariMessage("PLEASE_ENTER_VALID_OPERATION");
                    row.criteriaCode = "";
                } else if (data.message == "RELATION_EXIST") {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    row.criteriaCode = "";
                } else if (data.message == "PLEASE_ENTER_VALID_CRITERIA") {
                    this.warningMessage = this.vari[0].INVALID_CRITERIA_CODE;
                    row.criteriaCode = "";
                } else if (data.message == "PLEASE_ENTER_VALID_WAREHOUSE") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_WAREHOUSE;
                    row.warehouse = "";
                } else  {
                    this.warningMessage = this.getVariMessage(data.message);
                }
              
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationDataEdited = false;
                this.loadOpToCritList();
            }
        });
    }

    saveOperationToCommonCritList(selectedCriterias) {
        if (selectedCriterias && selectedCriterias.length > 0) {
            let params = {
                "opToCritList": selectedCriterias,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedOperationRecord.businessUnit : this.userData.businessUnit,
            };
            this.operationToCommonCritService.saveMultipleOperationToCommonCriteria(params).subscribe(data => {
                if (data.message) {
                    
                    let message = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadOpToCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOperationToCommonCritData();
                }
            });
    }

    deleteOperationToCommonCritData() {
        let dataGrid =this.dataGrid.getGridInstance();
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "criteriaCode":  selectedCriteriaRelationToBeDeactivated[0].criteriaCode,
                "businessUnit":  selectedCriteriaRelationToBeDeactivated[0].businessUnit,
                "warehouse":     selectedCriteriaRelationToBeDeactivated[0].warehouse,
                "loginId":       this.userData.loginId
            };
            this.operationToCommonCritService.deleteOperationToCommonCriteria(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationDataEdited = false;
                    this.loadOpToCritList();
                }
            });
        }
    }

    getMaxCritCodeOrder () {
        let maxCritCodeOrder = 0;
        for (let item of this.domain.operationToCommonCritListGridData) {
            maxCritCodeOrder = Math.max(maxCritCodeOrder, this.oneIfNull(item.critCodeOrder));
        }
        return maxCritCodeOrder;
    }

    addOperationCommonCrit() {
        const newOperationToCommonCrit = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "businessUnit":  this.userData.businessUnit,
            "loginId":       this.userData.loginId,
            "isNew":         true
        };

        this.domain.operationToCommonCritListGridData.push(newOperationToCommonCrit);
        this.operationToCommonCritGridDataSource.refreshMapSource();
        this.domain.operationToCriteriaCurrentRecord = newOperationToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.dataGrid.getGridInstance().refresh();
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.domain.operationToCommonCritListGridData = lodash.cloneDeep(this.originalGridData);
        this.operationToCommonCritGridDataSource.refreshMapSource();

        if (this.domain.operationToCommonCritListGridData.length) {
            this.domain.operationToCriteriaCurrentRecord = this.domain.operationToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {

        this.warehouseFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(rowData) {
        if ( rowData && rowData.length > 0 ) {
            this.domain.operationToCriteriaCurrentRecord.warehouse = rowData[0].warehouse;
            this.relationDataEdited = true;
        }
        this.changeSelectedRow();
    }

    criteCodeValueChanged(e: ValueChangedEvent, options:any){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.domain.operationToCriteriaCurrentRecord.criteriaCode = e.value ? e.value.toUpperCase() : '';
        this.relationDataEdited = true;
    }

    warehouseValueChanged(e: ValueChangedEvent, options:any){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.domain.operationToCriteriaCurrentRecord.warehouse = e.value ? e.value.toUpperCase() : '';
        this.relationDataEdited = true;
    }

    critCodeOrderValueChanged(e: ValueChangedEvent, options:any) {
        options.setValue(e.value);
        this.domain.operationToCriteriaCurrentRecord.critCodeOrder = e.value;
        this.relationDataEdited = true;
    }

}

