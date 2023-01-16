// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { CommodityToCommonCriteriaService } from './commodityToCommonRelationFormView.service';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import lodash from 'lodash';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { OperationFindFormComponent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { WarehouseFindFormComponent } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { CommonCriteriaFindFormComponent } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { IpCommodityToCommonRelationDomain } from '../commodityToCommonRelation.domain';
import { IpCommodityToCommonRelationController } from '../ipCommodityToCommonRelationController';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { IpCommodityToCommonCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritResponseDTO.model';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';
import { IpCommCrit } from 'src/sm_client/app/common/dataservice/domain/ipCommCrit.model';
import { CommodityToCommonRelationService } from '../commodityToCommonRelation.service';

@Component({
    selector: 'commodity-to-common-relation-form-view',
    templateUrl: './commodityToCommonRelationFormView.html'
})
export class CommodityToCommonCriteria extends IpCommodityToCommonRelationController implements OnInit, OnDestroy {
    commodityToCommonCriteriaService: CommodityToCommonCriteriaService;
    dataService: DataService;
    domain: IpCommodityToCommonRelationDomain;
    uiRouter: UIRouter;
    readOnly: boolean;
    ipCommodityToCommonCriteriaGridData: IpCommodityToCommonCritResponseDTO[];
    selectedRelation: IpCommodityToCommonCritResponseDTO;
    selectedRelationCopy: IpCommodityToCommonCritResponseDTO;
    relationDataEdited: boolean;
    relationNewRecord: boolean;;
    disableDeleteForIpCriteriaRel: boolean;
    gridListHelper: GridHelper;
    gridListConfig:  TipGridConfig<IpCommodityToCommonCritResponseDTO>;
    gridListContainer: string;
    gridListGenericName: string;
    relationDataRecord: boolean;
    ipCommodityToCommonCriteriaGridConfig: any;
    fromGrid: boolean;
    lookUpParams: any = {
        appliesTo: ['APPLIES_TO_IP']
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WarehouseFindFormComponent) wareHouseFindFormComponent: WarehouseFindFormComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent: CommonCriteriaFindFormComponent;

    constructor(commodityToCommonCriteriaService: CommodityToCommonCriteriaService, dataService: DataService,
        commodityToCommonRelationDomain: IpCommodityToCommonRelationDomain,
        uiRouter: UIRouter, tipSharedService: TipSharedService, commodityToCommonRelationService: CommodityToCommonRelationService) {
        super("commodityToCommonRelationFormView", commodityToCommonRelationService, dataService, uiRouter, commodityToCommonRelationDomain, tipSharedService);
        this.commodityToCommonCriteriaService = commodityToCommonCriteriaService;
        this.domain = commodityToCommonRelationDomain;
        this.dataService = dataService;
        this.activate();
    
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, "COMMODITY_RECORD_CHANGED", () => {
            this.activate();
            this.refreshData();
        });
    }

    activate() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteForIpCriteriaRel = true;
        this.fromGrid = false;
        this.selectedRelation = {};
        this.selectedRelationCopy = {};
        this.ipCommodityToCommonCriteriaGridData = [];
        this.readOnly =  this.domain.isViewOnly() || (objectIsEmpty(this.domain.currentSelectedRecord)) || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridListConfig = this.commodityToCommonCriteriaSetGridConfig();
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {

        this.loadIpCommodityCommonCriteriaListFromDb().then(success => {
            if(success) {
                this.ipCommodityToCommonCriteriaGridData = lodash.cloneDeep(this.domain.commodityToCriteriaData);
                this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[0];
                this.dataGrid.getGridInstance().refresh();
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        })
    }

    refreshData () {
        this.ipCommodityToCommonCriteriaGridData = lodash.cloneDeep(this.domain.commodityToCriteriaData);
        if(lodash.size(this.ipCommodityToCommonCriteriaGridConfig) > 0) {
            this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[0];
            this.dataGrid.getGridInstance().refresh();
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

   

    commodityToCommonCriteriaSetGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.commodityToCommonCriteriaService.getListGridColumns(this.vari[0]);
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

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.ipCommodityToCommonCriteriaGridData || this.ipCommodityToCommonCriteriaGridData.length == 0) {
                this.selectedRelation = {};
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            // if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
            //     || this.domain.isViewOnly() || !this.selectedRelation) {
            //     this.disableDeleteForIpCriteriaRel = true;
            //     e.component.columnOption("critCode", "allowEditing", false);
            //     e.component.columnOption("operationCode", "allowEditing", false);
            //     e.component.columnOption("warehouse", "allowEditing", false);
            //     e.component.columnOption("critCodeOrder", "allowEditing", false);

            // } else {
            //     this.disableDeleteForIpCriteriaRel = false;
            //     e.component.columnOption("critCode", "allowEditing", true);
            //     e.component.columnOption("operationCode", "allowEditing", true);
            //     e.component.columnOption("warehouse", "allowEditing", true);
            //     e.component.columnOption("critCodeOrder", "allowEditing", true);

            // }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                    this.selectedRelationCopy = lodash.cloneDeep(e.data);
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                this.disableDeleteForIpCriteriaRel = this.selectedRelation.businessUnit != this.userData.businessUnit;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.relationDataEdited == false) {
                this.selectedRelation = e.data;
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
            }
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly()) {
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);

            } else {
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (e.data.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
            if (!this.relationDataEdited || this.selectedRelation == e.key) {
                this.selectedRelation = e.key;
            } else if (!this.relationNewRecord && e.column.dataField == 'critCode') {
                e.cancel = true;
            } else {
                e.cancel = true;
            }
            if (e.column && e.column.dataField && (e.column.dataField == 'revisedBy' || e.column.dataField == 'dateRevised' || e.column.dataField == 'originatingBusinessUnit' || e.column.dataField == 'businessUnit'
            || e.column.dataField == 'description')) {
                e.cancel = true;
            }
        };
        return gridConfig;
    }
    

    addCommodityCommonCrit() {
        const newCommodityToCommonCrit = {
            "commRefNum":       this.domain.currentSelectedRecord.commRefNum,
            "businessUnit":     this.userData.businessUnit,
            "loginId":          this.userData.loginId,
            "critCode":         '',
            "description":      '',
            "operationCode":    '',
            "origBusinessUnit": this.userData.businessUnit,
        }
        this.ipCommodityToCommonCriteriaGridData.push(newCommodityToCommonCrit);
        this.selectedRelation = newCommodityToCommonCrit;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
        
    }

    saveCommodityToCommonCritData () {
        if (this.relationDataEdited && this.selectedRelation) {
            this.saveRow(this.selectedRelation);
        }
    }

    saveRow ( row: IpCommodityToCommonCritResponseDTO ) {
        let params = {
            "ipCommToCritPk": row.ipCommToCritPk ? row.ipCommToCritPk : 0,
            "commRefNum":     this.domain.currentSelectedRecord.commRefNum,
            "operationCode":  row.operationCode,
            "critCode":       row.critCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "warehouse":      row.warehouse ? row.warehouse : null,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId,
            "isNew":          this.relationNewRecord
        };

        let warningMessage = "";
 
            this.commodityToCommonCriteriaService.saveOrUpdateIpCommToCommonCriteria(params).subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "RELATION_EXIST") {
                        warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.critCode = "";
                    } else if (data.message == "INVALID_CRITERIA") {
                        warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.critCode = "";
                    } else if (data.message == "INVALID_OPERATION") {
                        warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        row.operationCode = "";
                    } else if (data.message == "WAREHOUSE_EXIST") {
                        warningMessage = this.vari[0].PLEASE_ENTER_VALID_WAREHOUSE;
                        row.warehouse = "";
                    } else {
                        warningMessage = data.message;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.loadData();
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.loadIpCommodityCommonCriteriaList();
                    this.dataGrid.getGridInstance().refresh();
                }
            });
    }

    openDeleteConfirmationModal() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                  this.deleteRelation(this.selectedRelation);
                } else {
                    this.rowCancelChanges();
                }
            });
    }

    deleteRelation (  row ) {
        let params = {
            "commRefNum":    this.domain.currentSelectedRecord.commRefNum,
            "critCode":      row.critCode,
            "businessUnit":  row.businessUnit,
            "loginId":       this.userData.loginId,
            "operationCode": row.operationCode,
            "warehouse":     row.warehouse
        };

        this.commodityToCommonCriteriaService.deleteIpCommToCommonCriteria(params).subscribe(data => {
                if (data.message) {
                 let warningMessage = data.message;
                 this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    this.loadData();
                }
            });
    }

    insertMutipleRecords (data) {

        let warningMessage;
        let params = {
            "ipCommToCritList": []
        };
        for ( let i = 0; i < data.length; i++ ) {
            if ( !this.checkCritCode(data[i].critCode) ) {
                let opToCrit = {
                    "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                    "critCode":     data[i].critCode,
                    "warehouse":    data[i].warehouse,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.ipCommToCritList.push( opToCrit );
            } else {
                warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                return;
            }
        }
        this.commodityToCommonCriteriaService.saveMultipleIpCommToCommonCriteria( params ).subscribe( data2 =>{
            if ( data2.message ) {
                if ( data2.message == "RELATION_EXIST" ) {
                    warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                } else if ( data2.message == "INVALID_CRITERIA" ) {
                    warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                } else if ( data2.message == "INVALID_OPERATION" ) {
                    warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                } else {
                    warningMessage = data2.message;
                }
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            } else {
                this.loadIpCommodityCommonCriteriaList();
            }
        } );
    }

    openOperationFindForm(index: number) {
        let clickedData = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && clickedData != this.selectedRelation) {
            return;
        }
        this.operationFindFormComponent.showFindForm(false);
    }

    operationFindFormGridClickOk(rowData: GOperation) {

        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.selectedRelation.operationCode = rowData[0].operationCode;
            this.relationDataRecord = true;
            this.relationDataEdited = true;
        }

    }


    openCommonCriteriaFindForm ( isSingleSelection: boolean, index?: number) {
        let clickedData = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && clickedData != this.selectedRelation) {
            return;
        }
        if ( isSingleSelection ) {  
                this.fromGrid = true;
                this.commonCriteriaFindFormComponent.showFindForm( "IP", false );
        } else {
            this.commonCriteriaFindFormComponent.showFindForm( "IP", true );
        }
    }

    commonCriteriaFindFormGridClickOK (data: IpCommCrit ) {
        if ( data ) {
            if ( this.fromGrid ) {
                this.fromGrid = false;
                if (this.checkCritCode(data[0].critCode)) {
                    let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})

                } else {
                    this.selectedRelation.critCode = data[0].critCode;
                    this.selectedRelation.description = data[0].critDesc;
                    this.relationDataEdited = true;
                }
            } else {
                this.insertMutipleRecords( data );
            }
        }
    }

    openWareHouseFindForm(index: number) {
        let clickedData = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (this.relationDataEdited && clickedData != this.selectedRelation) {
            return;
        }
        this.wareHouseFindFormComponent.showFindForm(false);
    }
    
    warehouseFindFormGridClickOK(rowData: GWarehouse[]) {
        if (rowData) {
            this.selectedRelation.warehouse = rowData[0].warehouse;
            this.relationDataEdited = true;
        }
    }


    checkCritCode(critCode: string) {
        let index = lodash.findIndex(this.ipCommodityToCommonCriteriaGridData, (data => {
            return data.critCode === critCode;
        }));

        return index != -1;
    }

    onOperationCodeValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.operationCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;

    }

    onCriteriaValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.critCode = lodash.toUpper(e.value);
        this.relationDataEdited = true;

    }
  
    onWareHouseValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.warehouse = lodash.toUpper(e.value);
        this.relationDataEdited = true;

    }

    onCritCodeOrderChanged(e: ValueChangedEvent) {
        this.selectedRelation.critCodeOrder = e.value;
        this.relationDataEdited = true;
    }


    
    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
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

    rowCancelChanges() {
        this.ipCommodityToCommonCriteriaGridData =lodash.cloneDeep(this.domain.commodityToCriteriaData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.ipCommodityToCommonCriteriaGridData.length) {
            this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[0];
            this.changeSelectedRow();
        }

        this.dataGrid.getGridInstance().refresh();
    }

    isDeleteButtonDisable() {
        return this.relationDataEdited  || this.readOnly || (this.selectedRelation.businessUnit != this.userData.businessUnit);
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
    }

    recordChanged(record?: any) {
        this.readOnly =  this.domain.isViewOnly() || (objectIsEmpty(record)) || record.businessUnit != this.userData.businessUnit;
        this.activate();
        this.loadData();
    }
}
