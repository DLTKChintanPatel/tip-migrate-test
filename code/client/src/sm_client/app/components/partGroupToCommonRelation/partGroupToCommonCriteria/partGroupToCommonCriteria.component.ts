import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from './../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from './../../messageDialogBox/messageDialogBox.service';
import { PartGroupToCommonRelationDomain } from '../partGroupToCommonRelation.domain';
import { PartGroupToCommonCriteriaService } from './partGroupToCommonCriteria.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { PartGroupToCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupToCommonCriteriaRequestDTO.model';
import { PartGroupToCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupToCommonCriteriaListRequestDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate } from '../../../utils/dateUtils';
import { CommonCriteriaFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { IpPgrpToCrit } from 'src/sm_client/app/common/dataservice/domain/ipPgrpToCrit.model';
import  { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';
import { PartGroupToCommonCriteriaResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupToCommonCriteriaResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
    selector: 'part-group-to-common-criteria',
    templateUrl: './partGroupToCommonCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        OperationFindFormComponent,
        WarehouseFindFormComponent,
        CommonCriteriaFindFormComponent,
        DxTextBoxModule
    ],
})

export class PartGroupToCommonCriteria  extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonCriteriaService : PartGroupToCommonCriteriaService;
    angularDataService: AngularDataService;
    domain: PartGroupToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    queryButton: boolean;
    partGroupToCommonCriteriaGridContainer : string;;
    partGroupToCommonCriteriaGenericName : string;
    partGroupToCommonCriteriaGridCanEdit : boolean;
    partGroupToCommonCriteriaGridData : PartGroupToCommonCriteriaResponseDTO[];
    originalPartGroupToCommonCriteriaGridData : PartGroupToCommonCriteriaResponseDTO[];
    warningMessage : string;
    createNewDisable : boolean;
    currentCriteriaRecord : PartGroupToCommonCriteriaResponseDTO;
    relationDataEdited : boolean;
    relationNewRecord : boolean;
    gridClean: boolean;
    screenIsViewOnly: boolean;
    partGuoupToCommCritRelationGridConfig: TipGridConfig<PartGroupToCommonCriteriaResponseDTO>;
    partGuoupToCommCritRelationGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent : CommonCriteriaFindFormComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(WarehouseFindFormComponent) warehouseFindFormComponent: WarehouseFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindForm: OperationFindFormComponent;
    multiSelectCommonCritFindForm: boolean;
    isNewRow: boolean;
    operationFindFormRow: IpPgrpToCrit;
    relationDataRecord: boolean;
    isScreenReadOnly: boolean;
    fromGrid: boolean;

    constructor(partGroupToCommonCriteriaService: PartGroupToCommonCriteriaService, angularDataService: AngularDataService,
        partgrouptocommonrelationdomain: PartGroupToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupToCommonCriteria", angularDataService, navigationService, partgrouptocommonrelationdomain, tipSharedService, router);

        this.partGroupToCommonCriteriaService = partGroupToCommonCriteriaService;
        this.domain = partgrouptocommonrelationdomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryButton = false;
        this.partGroupToCommonCriteriaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_PART_GROUP_TO_COMMON_CRIT_GRID_CONTAINER;
        this.partGroupToCommonCriteriaGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_PART_GROUP_TO_COMMON_CRIT_GRID_GENERIC_NAME;
        this.partGroupToCommonCriteriaGridCanEdit = false;
        this.partGroupToCommonCriteriaGridData =  [];
        this.originalPartGroupToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.createNewDisable = true;
        this.currentCriteriaRecord = {};
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.gridClean = true;
        let self1 = this;
        this.fromGrid =  false;
       
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadPartGroupCommonCriteriaList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedPartGroupRecord) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.currentCriteriaRecord = {};
        this.gridClean = true;
        this.partGuoupToCommCritRelationGridConfig = this.partGroupToCommonCriteriaSetGridConfig();
        this.partGuoupToCommCritRelationGridHelper = new GridHelper(this.angularDataService, this.partGroupToCommonCriteriaGridContainer, 
                this.partGroupToCommonCriteriaGenericName, this.dataGrid.getGridInstance());
        this.loadPartGroupCommonCriteriaList();
    }
    isSaveBtnEnable() {
        return this.relationDataEdited || this.relationNewRecord;
    }

    loadPartGroupCommonCriteriaList () {
        this.currentCriteriaRecord = {};
        if ( this.domain.currentSelectedPartGroupRecord ) {
            let params : PartGroupToCommonCriteriaRequestDTO = {
                "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup?.toUpperCase(),
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedPartGroupRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteriaList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.criteriaList ) {
                        this.partGroupToCommonCriteriaGridData = data.criteriaList;
                        this.originalPartGroupToCommonCriteriaGridData = lodash.cloneDeep( this.partGroupToCommonCriteriaGridData );
                    } else {
                        this.originalPartGroupToCommonCriteriaGridData = lodash.cloneDeep( this.partGroupToCommonCriteriaGridData );
                    }
                    this.dataGrid.getGridInstance().refresh();
                    if (this.partGroupToCommonCriteriaGridData && this.partGroupToCommonCriteriaGridData.length > 0) {
                        this.currentCriteriaRecord = this.partGroupToCommonCriteriaGridData[0];
                      //  this.changeSelectedRow();
                    }
                }
            } );
        }
    }

    partGroupToCommonCriteriaSetGridConfig (  ) {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.partGroupToCommonCriteriaGridContainer);
        gridConfig.columns = this.partGroupToCommonCriteriaService.getCriteriaGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
       // gridConfig.errorRowEnabled = false;
       // gridConfig.editable = false;
        gridConfig.export = {
            "enabled": true
        };
      //  gridConfig.enableAppearanceFocusedRow = false;
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        // gridConfig['bindingOptions'] =  {
        //     "dataSource": 'vm.results',
        //     "editing.allowUpdating": 'vm.gridcanedit',
        // };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            if (this.partGroupToCommonCriteriaGridData && this.partGroupToCommonCriteriaGridData.length > 0) {
                let selectedRowKeys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.currentCriteriaRecord;
                if (selectedRowKeys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentCriteriaRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.currentCriteriaRecord], false);
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }

            // if ( e.dataField == "criteriaCode" ) {
            //     e.editorElement.addClass('uppercase');
            //     e.editorOptions.maxLength = 20;
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.criteriaCode = args.value.toUpperCase();
            //         self.relationDataEdited = true;
            //     };
            // } else if (e.dataField == 'operationCode') {
            //     e.editorElement.addClass('uppercase');
            //     e.editorElement.maxLength = 15;
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.operationCode = args.value.toUpperCase();
            //         self.relationDataEdited = true;
            //     };
            // }
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        gridConfig.onEditingStart = (e) => {
            if (!this.relationDataEdited || this.currentCriteriaRecord == e.key) {
                this.currentCriteriaRecord = e.key;
                //this.changeSelectedRow();
            } else if (!this.relationNewRecord && e.column.dataField == 'criteriaCode') {
                e.cancel = true;
            } else {
                e.cancel = true;
            }
            if (this.currentCriteriaRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowKeys.length > 0) {
                if (!this.relationDataEdited) {
                    this.currentCriteriaRecord = e.selectedRowKeys[0];
                } else if (this.currentCriteriaRecord != e.selectedRowKeys[0]) {
                    e.component.selectRows([ this.currentCriteriaRecord ], false);
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (!this.isSaveBtnEnable() && e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentCriteriaRecord = e.data;
                this.changeSelectedRow();
            }
        };
        return gridConfig;
    }

    addPartGroupCommonCrit() {
        const newPartGroupToCommonCrit = {
            "criteriaCode":     '',
            "description":      '',
            "operationCode":    '',
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit,
        };
        this.partGroupToCommonCriteriaGridData.push(newPartGroupToCommonCrit);
        this.currentCriteriaRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.isNewRow = true;
        this.dataGrid.getGridInstance().selectRows([ newPartGroupToCommonCrit ], false);
        this.dataGrid.getGridInstance().refresh();
    }

    rowCancelChanges() {
        this.partGroupToCommonCriteriaGridData = lodash.cloneDeep(this.originalPartGroupToCommonCriteriaGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.partGroupToCommonCriteriaGridData.length) {
            this.currentCriteriaRecord = this.partGroupToCommonCriteriaGridData[0];
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.currentCriteriaRecord], false);
    }

    savePartGroupToCommonCritData () {
        if (this.relationDataEdited && this.currentCriteriaRecord) {
            this.saveRow(this.currentCriteriaRecord);
        }
    }

    saveRow ( row ) {
        let params = {
            "partGroup":      this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode":   row.criteriaCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":   this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedPartGroupRecord.businessUnit : this.userData.businessUnit,
            "operationCode":  row.operationCode ? row.operationCode.toUpperCase() : null,
            "warehouse":      row.warehouse ? row.warehouse : null,
            "loginId":        this.userData.loginId,
            "isNew":          this.relationNewRecord,
            "ipPgrpToCritPk": row.ipPgrpToCritPk
        };

        this.partGroupToCommonCriteriaService.saveOrUpdatePartGroupToCommonCriteria(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                if (data.message == "PLEASE_ENTER_VALID_OPERATION") {
                    this.warningMessage = this.getVariMessage("PLEASE_ENTER_VALID_OPERATION");
                    row.criteriaCode = "";
                    //this.warningMessage = data.message; //update for vari[0] message;
                } else if (data.message == "RELATION_EXIST") {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    row.criteriaCode = "";
                } else if (data.message == "PLEASE_ENTER_VALID_CRITERIA") {
                    this.warningMessage = this.vari[0].INVALID_CRITERIA_CODE;
                    row.criteriaCode = "";
                } else if (data.message == "PLEASE_ENTER_VALID_OPERATION") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    row.operationCode = "";
                } else if (data.message == "PLEASE_ENTER_VALID_WAREHOUSE") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_WAREHOUSE;
                    row.warehouse = "";
                } else  {
                    this.warningMessage = this.getVariMessage(data.message);
                }
                // row.critCodeOrder = this.currentCriteriaRecord.criteriaCodeOrder;
                // row.operationCode = this.currentCriteriaRecord.operationCode;
                // this.relationDataEdited = false;
                // this.relationNewRecord = false;
                // reject([]);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // let params2 = {
                //     "partGroup": this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                //     "criteriaCode": row.criteriaCode.toUpperCase(),
                //     "businessUnit": this.userData.businessUnit
                // };
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.isNewRow = false;
                this.loadPartGroupCommonCriteriaList();
                // this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteria(params2).then(data2 => {
                //     $log.info('getting full row data:', data2);
                //     let element = this.partGroupToCommonCriteriaGridData.find(function (item) {
                //         return item.criteriaCode == data2.criteriaCode;
                //     });

                //     element.criteriaCode = data2.criteriaCode;
                //     element.description = data2.description;
                //     element.critCodeOrder = data2.critCodeOrder;
                //     element.revisedBy = data2.revisedBy;
                //     element.dateRevised = data2.dateRevised;
                //     element.originatingBusinessUnit = data2.originatingBusinessUnit;
                //     element.businessUnit = data2.businessUnit;

                //     getGridInstance(this.partGroupToCommonCriteriaGridContainer).refresh();
                // });
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.relationNewRecord) {
                        this.deleteRow(this.currentCriteriaRecord);
                    } else {
                        this.rowCancelChanges();
                    }
                }
            });
    }

    deleteRow ( row ) {
        let params = {
            "partGroup":      this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode":   row.criteriaCode,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId,
            "ipPgrpToCritPk": row.ipPgrpToCritPk
        };
       
        this.partGroupToCommonCriteriaService.deletePartGroupToCommonCriteria(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                //reject([]);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loadPartGroupCommonCriteriaList();
                //resolve([]);
            }
        });
        
    }

    openCommonCritGridFindForm(isSingleSelection: boolean, rowIndex?: any) {
        let criteriaFindFormRow = this.dataGrid.getGridInstance().getKeyByRowIndex(rowIndex);
        if (this.isSaveBtnEnable() && this.currentCriteriaRecord != criteriaFindFormRow) {
            return;
        }
        this.dataGrid.getGridInstance().editRow(rowIndex);
       
        //angular.element('#commonCriteriaQuery').modal('show');
        showModal("#commonCriteriaQuery");
        if(isSingleSelection) {
            this.fromGrid = true;
            this.multiSelectCommonCritFindForm = false;
        } else{
            this.multiSelectCommonCritFindForm = true;
            this.isNewRow = false;
        }
        this.commonCriteriaFindFormComponent.showFindForm('IP', this.multiSelectCommonCritFindForm);
    }

    commonCriteriaFindFormGridClickOK(data) {
      
        hideModal("#commonCriteriaQuery");
        let params = {
            "pgToCritList": []
        };
        if (this.isNewRow) {
            this.currentCriteriaRecord.criteriaCode = data[0].critCode;
            this.currentCriteriaRecord.description = data[0].critDesc;
            this.relationDataEdited = true;
        } else {
            if (!this.isValidForMultipleInsert(data)) {
                return;
            }

            for (let i = 0; i < data.length; i++) {
                var opToCrit = {
                    "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                    "criteriaCode": data[i].critCode,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.pgToCritList.push(opToCrit);
            }
            this.partGroupToCommonCriteriaService.saveMultiplePartGroupToCommonCriteria(params).subscribe(data2 => {
                if (data2.message) {
                    if (data2.messageType == "WARNING") {
                        this.loadPartGroupCommonCriteriaList();
                    }
                    this.warningMessage = this.getVariMessage(data2.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadPartGroupCommonCriteriaList();
                }
            });
        }
    } 

    checkCritCode(critCode: string) {
        let index = lodash.findIndex(this.partGroupToCommonCriteriaGridData, (data => {
            return data.criteriaCode === critCode;
        }));

        return index != -1;
    }
    openOperationFindForm(index: number) {
        let clickedData = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.isSaveBtnEnable() && clickedData != this.currentCriteriaRecord) {
            return;
        }
        this.operationFindForm.showFindForm(false);
    }

    operationFindFormGridClickOk ( rowData ) {
        hideModal("#OperationFind");
       // angular.element('#OperationFind').modal('hide');
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.currentCriteriaRecord.operationCode = rowData[0].operationCode;
            this.relationDataRecord = true;
            this.relationDataEdited = true;
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid =  this.dataGrid.getGridInstance();
        this.operationFindFormRow = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentCriteriaRecord != this.operationFindFormRow) {
            return;
        }
        //angular.element('#warehouseQuery').modal('show');
       // showModal("#warehouseQuery");
        this.warehouseFindFormComponent.showFindForm(false);
        //openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        hideModal("#warehouseQuery");
        //angular.element('#warehouseQuery').modal('hide');
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].warehouse) {
            this.currentCriteriaRecord.warehouse = rowData[0].warehouse;
            this.relationDataEdited = true;
        }
    }

    disableComCritRelDelete() {
        return (!this.domain.currentSelectedPartGroupRecord || this.relationDataEdited  || this.domain.isViewOnly() || this.objectIsEmpty(this.currentCriteriaRecord) || this.currentCriteriaRecord.businessUnit != this.userData.businessUnit);
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        let exist = relationList.some(item => this.partGroupToCommonCriteriaGridData.some(item2 => item2.criteriaCode == item.criteriaCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    onCommCritValueChanged(e: ValueChangedEvent,options) {
		options.data.criteriaCode = lodash.toUpper(e.value);
        this.currentCriteriaRecord.criteriaCode = lodash.cloneDeep(options.data.criteriaCode);
        this.relationDataEdited = true;
	}
    onOperationCodeValueChanged(e: ValueChangedEvent,options){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.relationDataEdited = true;
    }

    onWarehouseValueChanged(e: ValueChangedEvent,options){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.warehouse = e.value ? e.value.toUpperCase() : '';
        this.relationDataEdited = true;
    }

}
