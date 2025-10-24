import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcessToCommonCriteriaService } from './processToCommonCriteria.service';
import { ProcessToCommonRelationDomain } from '../processToCommonRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { IpProcessToCommonCriteriaResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaResponseDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { IpProcessToCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaRequestDTO.model';
import * as lodash from 'lodash';
import { IpCommCrit } from 'src/sm_client/app/common/dataservice/domain/ipCommCrit.model';
import { IpProcessToCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaListRequestDTO.model';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'process-to-common-criteria',
    templateUrl: './processToCommonCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DxTextBoxModule,
        CommonCriteriaFindFormComponent,
        WarehouseFindFormComponent
    ],})
export class ProcessToCommonCriteria extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonCriteriaService: ProcessToCommonCriteriaService;
    angularDataService: AngularDataService;
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    newProcessToCommonRelationRecord: any;
    vari: any[];

    ipProcessToCommonRelationGridContainer: GRID_CONTAINERS_GENERIC_NAMES = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER;
    ipProcessToCommonRelationGridGenericName:  GRID_CONTAINERS_GENERIC_NAMES = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;
    ipProcessToCommonRelationGridConfig: TipGridConfig<IpProcessToCommonCriteriaResponseDTO>;
    ipProcessToCommonRelationGridListHelper: GridHelper;
    ipProcessToCommonCritGridData: IpProcessToCommonCriteriaResponseDTO[] = [];
    processToCommonCriteriaOriginalGridData: IpProcessToCommonCriteriaResponseDTO[] = [];

    selectedRelation: IpProcessToCommonCriteriaResponseDTO;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    selectedRelationOriginalData: IpProcessToCommonCriteriaResponseDTO;
    currentCriteriaRowIndex: number;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    commonCriteriaFindFormComponent:  LazyLoadedChildHelper<CommonCriteriaFindFormComponent> = new LazyLoadedChildHelper();    
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormComponentInit(element : CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindFormComponent.componentSetter(element);
    }
    
    warehouseFindFormComponent: LazyLoadedChildHelper<WarehouseFindFormComponent> = new LazyLoadedChildHelper();
    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.warehouseFindFormComponent.componentSetter(element);
    }

    constructor(processToCommonCriteriaService: ProcessToCommonCriteriaService,
        processToCommonRelationDomain: ProcessToCommonRelationDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("processToCommonRelationFormView", tipSharedService.angularDataService, tipSharedService.navigationService, processToCommonRelationDomain, tipSharedService, router);

        this.processToCommonCriteriaService = processToCommonCriteriaService;
        this.domain = processToCommonRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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

    ngAfterViewInit(): void {
        this.ipProcessToCommonRelationGridListHelper = new GridHelper(this.angularDataService, this.ipProcessToCommonRelationGridContainer, 
            this.ipProcessToCommonRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    loadGridConfigAndData(): void {
        this.ipProcessToCommonRelationGridConfig = this.getGridConfig();
        this.loadProcessCommonCriteriaList();
    }
    
    loadProcessCommonCriteriaList (): void {
        if ( this.domain.currentSelectedRecord ) {
            let params: IpProcessToCommonCriteriaRequestDTO = {
                "processCode":          this.domain.currentSelectedRecord.processCode.toUpperCase(),
                "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":             this.domain.userData.usingChildren
            };
            this.processToCommonCriteriaService.getIpProcessToCommonCriteriaList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ipProcessToCommonCritGridData = lodash.get(data, 'criteriaList', []);
                    this.processToCommonCriteriaOriginalGridData = lodash.cloneDeep( this.ipProcessToCommonCritGridData );
                    this.refreshDataGrid();
                }
            } );
        }
    }

    insertRow ( row: IpProcessToCommonCriteriaResponseDTO): void {
        if (!row.criteriaCode) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_VALID_CRITERIA"), MESSAGE_DIALOG_BOX.OK);
        } else {
            let params: IpProcessToCommonCriteriaRequestDTO = {
                "processCode":       this.domain.currentSelectedRecord.processCode.toUpperCase(),
                "criteriaCode":      row.criteriaCode.toUpperCase(),
                "critCodeOrder":     row.critCodeOrder ? row.critCodeOrder : null,
                "operationCode":     row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":      this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                    this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "isNew":             this.isCreatingNewRelation,
                "ipProcessToCritPk": row.ipProcessToCritPk ? row.ipProcessToCritPk : 0,
                "warehouse":         row.warehouse ? row.warehouse : null,
            };
            this.processToCommonCriteriaService.saveOrUpdateIpProcessToCommonCriteria( params ).subscribe( data =>{
                // TODO: Fix hlog usage - $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    if (data.message == "RELATION_EXIST") {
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

    deleteRow (  ): void {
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

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRow();
                }
            });
    }

    removeFromRelationGrid(): void {
        if (this.ipProcessToCommonCritGridData && this.ipProcessToCommonCritGridData.length > 0) {
            let index: number = this.ipProcessToCommonCritGridData.indexOf(this.selectedRelation);
            if (index !== -1) {
                this.ipProcessToCommonCritGridData.splice(index, 1);
                this.dataGrid.getGridInstance().refresh();
                if (lodash.size(this.ipProcessToCommonCritGridData) > 0) {
                    this.selectedRelation = this.ipProcessToCommonCritGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    getGridConfig(): TipGridConfig<IpProcessToCommonCriteriaResponseDTO> {
        let self: ProcessToCommonCriteria = this;
        let gridConfig = GridComponent.getGridDefaultConfig<IpProcessToCommonCriteriaResponseDTO>(this.ipProcessToCommonRelationGridContainer);
        gridConfig.columns = this.processToCommonCriteriaService.getCriteriaGridColumns(this.vari[0], this.domain.isViewOnly());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isViewOnly(),
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.ipProcessToCommonCritGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow: IpProcessToCommonCriteriaResponseDTO = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    // TODO: Fix hlog usage - $log.info("Selecting First Row");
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
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (self.domain.relationDataEdited == false && e.data) {
                self.selectedRelation = e.data;
            }
            this.changeSelectedRow();
            if (self.domain.isViewOnly() || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("criteriaCode", "allowEditing", false);
                e.component.columnOption("critCodeOrder", "allowEditing", false);
                e.component.columnOption("warehouse", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("criteriaCode", "allowEditing", true);
                e.component.columnOption("critCodeOrder", "allowEditing", true);
                e.component.columnOption("warehouse", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if(e.data.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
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

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "critCodeOrder") {
                let valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    self.domain.relationDataEdited = true;
                    valueChangedSuper(args);
                };
            }
        };

        gridConfig.stateStoring = this.ipProcessToCommonRelationGridListHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipProcessToCommonRelationGridListHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openCommonCriteriaFormMultiple (): void {
        this.selectMultipleRelation = true;
        this.commonCriteriaFindFormComponent.loadComponent().then(commonCriteriaFindForm => {
            commonCriteriaFindForm.showFindForm("IP", this.selectMultipleRelation);
        });
    }

    openCommonCriteriaFindFormSingle ( rowIndex: number ): void {
        this.currentCriteriaRowIndex = rowIndex;
        this.selectMultipleRelation = false;
        this.commonCriteriaFindFormComponent.loadComponent().then(commonCriteriaFindForm => {
            commonCriteriaFindForm.showFindForm("IP", this.selectMultipleRelation);
        });
    }

    checkDuplicatedRecordExist( data: IpCommCrit[] ): boolean {
        let recordExist: boolean = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.ipProcessToCommonCritGridData.length; j++) {
                if (this.ipProcessToCommonCritGridData[j].criteriaCode === data[i].critCode ) {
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

    checkDuplicatedCritCodeExist( critCode: string, warehouse: string): boolean {
        let recordExist: boolean = false;
        for (let i = 0; i <this.ipProcessToCommonCritGridData.length; i++) {
            if(this.ipProcessToCommonCritGridData[i].criteriaCode === critCode && this.ipProcessToCommonCritGridData[i].warehouse === warehouse) {
                return true;
            }
        }
        return false;

    } 

    commonCriteriaFindFormGridClickOK ( selectedCriterias: IpCommCrit[] ): void {
        console.log(selectedCriterias.length)
        if (lodash.size(selectedCriterias) > 0) {
           
            if (!this.selectMultipleRelation) {
                this.addSingleCriteriaRelationToGrid(selectedCriterias[0]);
            } else {
                this.addMultipleCriteriaRelationToGrid(selectedCriterias);
            }
        }
    }

    addMultipleCriteriaRelationToGrid(selectedCriterias: IpCommCrit[]): void {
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
                this.refreshDataGrid();
            }
        });
    }

    addSingleCriteriaRelationToGrid(criteria : IpCommCrit): void {
        if (criteria && criteria.critCode) {
            this.selectedRelation.criteriaCode = criteria.critCode;
            this.selectedRelation.originatingBusinessUnit = criteria.businessUnit;
            this.selectedRelation.description = criteria.critDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: IpProcessToCommonCriteriaResponseDTO = {
            "criteriaCode":     "",
            "description":      "",
            "originatingBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.ipProcessToCommonCritGridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.changeSelectedRow();
        this.refreshDataGrid();
    }

    saveRelationChanges(): void {
        this.insertRow(this.selectedRelation);
    }

    cancelRelationChanges(): void {
        this.ipProcessToCommonCritGridData = lodash.cloneDeep(this.processToCommonCriteriaOriginalGridData);
        if (this.ipProcessToCommonCritGridData.length > 0) {
            this.selectedRelation = this.ipProcessToCommonCritGridData[0];
            this.changeSelectedRow();
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectMultipleRelation = false;
        this.refreshDataGrid();
    }

    openWarehouseFindFormModal(): void {
        this.warehouseFindFormComponent.loadComponent().then(warehouseFindForm => {
            warehouseFindForm.showFindForm(false);
        });
    }

    warehouseFindFormGridClickOK(selectedWarehouses: GWarehouse[]): void {
        if (lodash.size(selectedWarehouses) > 0) {
            this.selectedRelation.warehouse = selectedWarehouses[0].warehouse;
            this.domain.relationDataEdited = true;
        }
    }

    onCriteriaCodeValueChanged(e: ValueChangedEvent, options): void {
        options.data.criteriaCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
	}

    onWarehouseValueChanged(e: ValueChangedEvent, options): void {
        options.data.warehouse = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
	}

    changeSelectedRow(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
    }

    refreshDataGrid(): void {
        this.dataGrid.getGridInstance().refresh();
    }

    showFindForms(): boolean {
        return !lodash.isEmpty(this.domain) && !this.domain.isViewOnly() 
            && !lodash.isEmpty(this.selectedRelation) && this.selectedRelation.businessUnit == this.userData.businessUnit;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
