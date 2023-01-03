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
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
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
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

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
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("commodityToCommonRelationFormView", dataService, uiRouter, commodityToCommonRelationDomain, tipSharedService);
        this.commodityToCommonCriteriaService = commodityToCommonCriteriaService;
        this.domain = commodityToCommonRelationDomain;
        this.dataService = dataService;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.activate();
            this.loadData();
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
    }

    ngAfterViewInit() {
        this.loadIpCommodityCommonCriteriaList().then(success => {
            if(success) {
                this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
                this.gridListConfig = this.commodityToCommonCriteriaSetGridConfig();
            }
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData () {
        this.loadIpCommodityCommonCriteriaList().then(success => {
            if(success) {
                this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[0];
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    loadIpCommodityCommonCriteriaList () {
        if ( this.domain.currentSelectedRecord ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.commodityToCommonCriteriaService.getIpCommodityToCommonCriteriaList( params )).then( data =>{
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    return false;
                } else {
                    this.ipCommodityToCommonCriteriaGridData = [];
                    if ( data.ipCommodityToCommonCriteriaList ) {
                        this.ipCommodityToCommonCriteriaGridData = data.ipCommodityToCommonCriteriaList;
                    }
                    
                    this.disableDeleteForIpCriteriaRel = data.ipCommodityToCommonCriteriaList.length > 0;
                    this.dataGrid.getGridInstance().refresh();
                    return true;
                }
            } );
        }
    }

    commodityToCommonCriteriaSetGridConfig() {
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
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) 
                || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteForIpCriteriaRel = true;
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);

            } else {
                this.disableDeleteForIpCriteriaRel = false;
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);

            }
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
                this.disableDeleteForIpCriteriaRel = true;
                e.component.columnOption("critCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);

            } else {
                this.disableDeleteForIpCriteriaRel = false;
                e.component.columnOption("critCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.relationDataEdited == true && e.data != this.selectedRelation) {
                e.cancel = true;
            } else {
                this.selectedRelation = e.data;
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
               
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
                    this.loadIpCommodityCommonCriteriaList();
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                    
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.loadIpCommodityCommonCriteriaList();
                    this.dataGrid.getGridInstance().refresh();
                    this.disableDeleteForIpCriteriaRel = false;
                }
            });
    }

    openDeleteConfirmationModal() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                  this.deleteRelation();
                }
            });
    }

    deleteRelation (  ) {
        let params = {
            "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
            "critCode":     this.selectedRelation.critCode,
            "businessUnit": this.selectedRelation.businessUnit,
            "loginId":      this.userData.loginId
        };

        this.commodityToCommonCriteriaService.deleteIpCommToCommonCriteria(params).subscribe(data => {
                if (data.message) {
                 let warningMessage = data.message;
                 this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    this.loadIpCommodityCommonCriteriaList();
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

    }

    onCriteriaValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.critCode = lodash.toUpper(e.value);

    }
  
    onWareHouseValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.warehouse = lodash.toUpper(e.value);

    }

    onCritCodeOrderChanged(e: ValueChangedEvent) {
        this.selectedRelation.critCodeOrder = e.value;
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
        let selectedRelationIndex = this.ipCommodityToCommonCriteriaGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.ipCommodityToCommonCriteriaGridData.splice(selectedRelationIndex, 1);
            if (this.ipCommodityToCommonCriteriaGridData.length > 0) {
                if (selectedRelationIndex == 0) {
                    this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[selectedRelationIndex];
                } else {
                    selectedRelationIndex--;
                    this.selectedRelation = this.ipCommodityToCommonCriteriaGridData[selectedRelationIndex];
                }            }
            else {
                this.selectedRelation = {};
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.ipCommodityToCommonCriteriaGridData[selectedRelationIndex] = this.selectedRelationCopy;
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();

    }

    recordChanged(record?: any) {
        this.readOnly =  this.domain.isViewOnly() || (objectIsEmpty(record)) || record.businessUnit != this.userData.businessUnit;
        this.activate();
        this.loadData();
    }
}
