// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ProcessToCommonCriteriaService } from './processToCommonCriteria.service';
import { ProcessToCommonRelationDomain } from '../processToCommonRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { IpProcessToCommonCriteriaResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaResponseDTO.model';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { WarehouseFindFormComponent } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { IpProcessToCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaRequestDTO.model';
import lodash from 'lodash';
import { IpCommCrit } from 'src/sm_client/app/common/dataservice/domain/ipCommCrit.model';
import { IpProcessToCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaListRequestDTO.model';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';

@Component({
    selector: 'process-to-common-criteria',
    templateUrl: './processToCommonCriteria.html'
})
export class ProcessToCommonCriteria extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonCriteriaService: ProcessToCommonCriteriaService;
    dataService: DataService;
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newProcessToCommonRelationRecord: any;
    vari: any[];

    ipProcessToCommonRelationGridContainer: string = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER;
    ipProcessToCommonRelationGridGenericName:  string = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;
    ipProcessToCommonRelationGridConfig: TipGridConfig<IpProcessToCommonCriteriaResponseDTO>;
    ipProcessToCommonRelationGridListHelper: GridHelper;
    ipProcessToCommonRelationOriginalGridData: IpProcessToCommonCriteriaResponseDTO[] = [];
    processToCommonCriteriaGridData: IpProcessToCommonCriteriaResponseDTO[] = [];

    selectedRelation: IpProcessToCommonCriteriaResponseDTO;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    selectedRelationOriginalData: IpProcessToCommonCriteriaResponseDTO;
    currentCriteriaRowIndex: number;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent: CommonCriteriaFindFormComponent;
    @ViewChild(WarehouseFindFormComponent) warehouseFindFormComponent: WarehouseFindFormComponent;

    constructor(processToCommonCriteriaService: ProcessToCommonCriteriaService,
        processToCommonRelationDomain: ProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("processToCommonRelationFormView", tipSharedService.dataService, uiRouter, processToCommonRelationDomain, tipSharedService);

        this.processToCommonCriteriaService = processToCommonCriteriaService;
        this.domain = processToCommonRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadProcessCommonCriteriaList();
        })
    }


    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.ipProcessToCommonRelationGridListHelper = new GridHelper(this.dataService, this.ipProcessToCommonRelationGridContainer, 
            this.ipProcessToCommonRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData() {
        this.ipProcessToCommonRelationGridConfig = this.getGridConfig();
        this.loadProcessCommonCriteriaList();
    }
    
    loadProcessCommonCriteriaList () {
        if ( this.domain.currentSelectedRecord ) {
            let params: IpProcessToCommonCriteriaRequestDTO = {
                "processCode":          this.domain.currentSelectedRecord.processCode.toUpperCase(),
                "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":             this.domain.queryData.usingChildren
            };
            this.processToCommonCriteriaService.getIpProcessToCommonCriteriaList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.processToCommonCriteriaGridData = lodash.get(data, 'criteriaList', []);
                    this.ipProcessToCommonRelationOriginalGridData = lodash.cloneDeep( this.processToCommonCriteriaGridData );
                }
            } );
        }
    }

    // saveRow ( row, defer, e ) {
    //     let params: IpProcessToCommonCriteriaRequestDTO = {
    //         "processCode":   this.domain.currentSelectedRecord.processCode.toUpperCase(),
    //         "criteriaCode":  row.criteriaCode,
    //         "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
    //         "businessUnit":  this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
    //         "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
    //         "loginId":       this.userData.loginId,
    //         "warehouse":     row.warehouse ? row.warehouse : null,
    //     };
    //     this.processToCommonCriteriaService.saveOrUpdateIpProcessToCommonCriteria( params ).subscribe( data =>{
    //         $log.info( 'Received: ', data );
    //         if ( data.message ) {
    //             row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
    //             row.operationCode = this.currentCriteriaRecord.operationCode;
    //             defer.reject('');
    //             this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             let params2: IpProcessToCommonCriteriaRequestDTO = {
    //                 "processCode":  this.domain.currentSelectedRecord.processCode.toUpperCase(),
    //                 "criteriaCode": row.criteriaCode.toUpperCase(),
    //                 "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
    //                 "queryLbu":     this.domain.queryData.usingChildren
    //             };
    //             defer.resolve();
    //             this.processToCommonCriteriaService.getIpProcessToCommonCriteria( params2 ).subscribe( data2 =>{
    //                 $log.info( 'getting full row data:', data2 );
    //                 let element: IpProcessToCommonCriteriaResponseDTO = this.processToCommonCriteriaGridData.find( function ( item ) {
    //                     return item.criteriaCode == data2.criteriaCode;
    //                 } );

    //                 element.criteriaCode = data2.criteriaCode;
    //                 element.description = data2.description;
    //                 element.critCodeOrder = data2.critCodeOrder;
    //                 element.revisedBy = data2.revisedBy;
    //                 element.dateRevised = data2.dateRevised;
    //                 element.originatingBusinessUnit = data2.originatingBusinessUnit;
    //                 element.businessUnit = data2.businessUnit;

    //                 getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
    //             } );
    //         }
    //     } );
    // }

    insertRow ( row: IpProcessToCommonCriteriaResponseDTO) {
        if (!row.criteriaCode) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_VALID_CRITERIA"), MESSAGE_DIALOG_BOX.OK);
        } else {
            let params: IpProcessToCommonCriteriaRequestDTO = {
                "processCode":       this.domain.currentSelectedRecord.processCode.toUpperCase(),
                "criteriaCode":      row.criteriaCode.toUpperCase(),
                "critCodeOrder":     row.critCodeOrder ? row.critCodeOrder : null,
                "operationCode":     row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":      this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "isNew":             this.isCreatingNewRelation,
                "ipProcessToCritPk": row.ipProcessToCritPk ? row.ipProcessToCritPk : 0,
                "warehouse":         row.warehouse ? row.warehouse : null,
            };
            this.processToCommonCriteriaService.saveOrUpdateIpProcessToCommonCriteria( params ).subscribe( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadProcessCommonCriteriaList();
                    this.dataGrid.getGridInstance().refresh();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            } );
        }
    }

    deleteRow (  ) {
        let row: IpProcessToCommonCriteriaResponseDTO = this.selectedRelation;
        let params: IpProcessToCommonCriteriaRequestDTO = {
            "processCode":  this.domain.currentSelectedRecord.processCode.toUpperCase(),
            "criteriaCode": row.criteriaCode,
            "businessUnit": row.businessUnit,
            "warehouse":    row.warehouse,
            "loginId":      this.userData.loginId
        };
        this.processToCommonCriteriaService.deleteIpProcessToCommonCriteria( params ).subscribe( data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        } );
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRow();
                }
            });
    }

    removeFromRelationGrid() {
        if (this.ipProcessToCommonRelationOriginalGridData && this.ipProcessToCommonRelationOriginalGridData.length > 0) {
            let index: number = this.ipProcessToCommonRelationOriginalGridData.indexOf(this.selectedRelation);
            if (index !== -1) {
                this.ipProcessToCommonRelationOriginalGridData.splice(index, 1);
                if (lodash.size(this.ipProcessToCommonRelationOriginalGridData) > 0) {
                    this.selectedRelation = this.ipProcessToCommonRelationOriginalGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    getGridConfig() {
        let self: ProcessToCommonCriteria = this;
        let gridConfig = GridComponent.getGridDefaultConfig<IpProcessToCommonCriteriaResponseDTO>(this.ipProcessToCommonRelationGridContainer);
        gridConfig.columns = this.processToCommonCriteriaService.getCriteriaGridColumns(this.vari[0], this.domain.isViewOnly());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isViewOnly(),
        };

        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.ipProcessToCommonRelationOriginalGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([self.selectedRelation], false);
                }

                if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.isViewOnly() || lodash.isEmpty(self.selectedRelation)) {
                    self.disableDeleteButton = true;
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    self.disableDeleteButton = false;
                    e.component.columnOption("criteriaCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows([self.selectedRelation], false);
            if (self.domain.isViewOnly() || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("criteriaCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("criteriaCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows([self.selectedRelation], false);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationOriginalData = lodash.cloneDeep(self.selectedRelation);
            }
            if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField && (e.column.dataField == 'revisedBy' || e.column.dataField == 'dateRevised' || e.column.dataField == 'originatingBusinessUnit' ||
            e.column.dataField == 'businessUnit' || e.column.dataField == 'description')) {
                e.cancel = true;
            }
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'criteriaCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.criteriaCode) {
        //                     container.append(`${options.data.criteriaCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if ( !self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
        //                     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaFindFormSingle(${options.rowIndex})"></i>`)(self.$scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.criteriaCode,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             self.domain.relationDataEdited = true;
        //                         }
        //                     });
        //                 if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
        //                     $(cellElement).css("position", "relative");
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCriteriaFindFormSingle(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.$scope));
        //                 }
        //             };
        //             col.validationRules = [
        //                 {
        //                     "type":    "required",
        //                     "message": self.vari[0].PLEASE_ENTER_VALID_CRITERIA
        //                 },
        //             ];
        //         }
        //         if ( col.dataField === 'warehouse') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.warehouse) {
        //                     container.append(`${options.data.warehouse} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
        //                     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.$scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":          options.data.warehouse,
        //                         "onValueChanged": (e) => {
        //                             let value = e.value ? e.value.toUpperCase() : '';
        //                             value = (value.length > 8) ? value.substring(0, 8) : value;
        //                             options.setValue(value);
        //                             self.domain.relationDataEdited = true;
        //                         }
        //                     });
        //                 if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
        //                     $(cellElement).css("position", "relative");
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.$scope));
        //                 }
        //             };
        //         }
        //     });
        // };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "critCodeOrder") {
                let valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    $log.info('onValueChanged', args);
                    self.domain.relationDataEdited = true;
                    valueChangedSuper(args);
                };
            }
        };

        gridConfig.stateStoring = this.ipProcessToCommonRelationGridListHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipProcessToCommonRelationGridListHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openCommonCriteriaFormMultiple () {
        this.selectMultipleRelation = true;
        this.commonCriteriaFindFormComponent.showFindForm("IP", this.selectMultipleRelation);
    }

    openCommonCriteriaFindFormSingle ( rowIndex: number ) {
        this.currentCriteriaRowIndex = rowIndex;
        this.selectMultipleRelation = false;
        this.commonCriteriaFindFormComponent.showFindForm("IP", this.selectMultipleRelation);
    }

    checkDuplicatedRecordExist( data: IpCommCrit[] ) {
        let recordExist: boolean = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.ipProcessToCommonRelationOriginalGridData.length; j++) {
                if (this.ipProcessToCommonRelationOriginalGridData[j].criteriaCode === data[i].critCode) {
                    recordExist = true;
                    break;
                }
            }
            if ( recordExist ) {
                return true;
            }
        }
        return false;
    }

    commonCriteriaFindFormGridClickOK ( selectedCriterias: CommonCriteriaFindFormEvent ) {
        if (lodash.size(selectedCriterias) > 0) {
            let recordAlreadyExist = this.checkDuplicatedRecordExist(selectedCriterias);
            if (recordAlreadyExist) {
                this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CRITERIA_EXISTS"), MESSAGE_DIALOG_BOX.OK);
                return;
            }
            if (!this.selectMultipleRelation) {
                this.addSingleCriteriaRelationToGrid(selectedCriterias[0]);
            } else {
                this.addMultipleCriteriaRelationToGrid(selectedCriterias);
            }
        }
    }

    addMultipleCriteriaRelationToGrid(selectedCriterias: IpCommCrit[]) {
        let params: IpProcessToCommonCriteriaListRequestDTO = {
            "processToCritList": []
        };
        for (let i = 0; i < selectedCriterias.length; i++) {
            let processToCrit : IpProcessToCommonCriteriaRequestDTO = {
                "processCode":  this.domain.currentSelectedRecord.processCode.toUpperCase(),
                "criteriaCode": selectedCriterias[i].critCode,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            params.processToCritList.push(processToCrit);
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit 
                : this.userData.businessUnit;
        }
        this.processToCommonCriteriaService.saveMultipleIpProcessToCommonCriteria(params).subscribe(response => {
            if (response.message) {
                this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loadProcessCommonCriteriaList();
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    addSingleCriteriaRelationToGrid(criteria : IpCommCrit) {
        if (criteria && criteria.critCode) {
            this.selectedRelation.criteriaCode = criteria.critCode;
            this.selectedRelation.originatingBusinessUnit = criteria.businessUnit;
            this.selectedRelation.description = criteria.critDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: IpProcessToCommonCriteriaResponseDTO = {
            // "chType":           this.domain.currentSelectedRecord.processCode,
            "criteriaCode":     null,
            "description":      null,
            "originatingBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.ipProcessToCommonRelationOriginalGridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index: number = this.ipProcessToCommonRelationOriginalGridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        dataGrid.refresh();
    }

    saveRelationChanges() {
        this.insertRow(this.selectedRelation);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.ipProcessToCommonRelationOriginalGridData.splice(this.ipProcessToCommonRelationOriginalGridData.length - 1, 1);
            if (this.ipProcessToCommonRelationOriginalGridData.length > 0) {
                this.selectedRelation = this.ipProcessToCommonRelationOriginalGridData[0];
            }
        } else {
            let index = this.ipProcessToCommonRelationOriginalGridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.ipProcessToCommonRelationOriginalGridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectMultipleRelation = false;
    }

    openWarehouseFindFormModal() {
        this.warehouseFindFormComponent.showFindForm(false);
    }

    warehouseFindFormGridClickOK(selectedWarehouse: GWarehouse) {
        if (selectedWarehouse) {
            this.selectedRelation.warehouse = selectedWarehouse.warehouse;
            this.domain.relationDataEdited = true;
        }
    }

    onCriteriaCodeValueChanged(e: ValueChangedEvent, options) {
        options.data.criteriaCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
	}

    onWarehouseValueChanged(e: ValueChangedEvent, options) {
        options.data.warehouse = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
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
}
