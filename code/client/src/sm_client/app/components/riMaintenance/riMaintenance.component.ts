// LINT_TAG B59D9DF2C958A68AAFA16B94032678EDA318FA645115A2426681938C9997B8E0
'use strict';
import $log from 'hlog';
import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import lodash from 'lodash';
import { RiMaintenanceCommonController } from './riMaintenanceCommon.controller';
import { ReceivingMaintenanceService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
import { firstValueFrom } from '../../utils/observableUtils';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
@Component({
	selector: 'ri-Maintenance-Component',
	templateUrl: './riMaintenance.html'
  })
export class RiMaintenanceComponent extends RiMaintenanceCommonController implements OnInit,OnDestroy, AfterViewInit  {

    riMaintenanceService: ReceivingMaintenanceService;
    findFormLoaded:any;
    createInspOrigin:string;
    canCreateSiModule:boolean;
    userAcceptedWarnings:string[];
    validData:boolean;
    confirmMessage:string;
    transactList:any[];
  
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.domain.warehouseFindForm.componentSetter(e);
    }


    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(e);
    }


    @ViewChild(CommodityFindFormComponent) set CommodityFindFormInit(e: CommodityFindFormComponent) {
        this.domain.commodityFindForm.componentSetter(e);
    }

   
    @ViewChild(SupplierFindFormComponent) set SupplierFindFormInit(e: SupplierFindFormComponent) {
        this.domain.supplierFindForm.componentSetter(e);
    }


    @ViewChild(ManufacturerFindFormComponent) set ManufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.domain.manufacturerFindForm.componentSetter(e);
    }

     
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.domain.customerFindForm.componentSetter(e);
    }


    @ViewChild(PartFamilyFindFormComponent) set PartFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.domain.partFamilyFindForm.componentSetter(e);
    }
   
    @ViewChild(PartGroupFindFormComponent) set PartGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.domain.partGroupFindForm.componentSetter(e);
    }

    @ViewChild('createRiModal', { static: false }) createRiModal: ElementRef;
    @ViewChild('keyDataGrid') keyDataGrid: GridComponent;
    @ViewChild('RIPurchasingDetailsGrid') RIPurchasingDetailsGrid: GridComponent;
    @ViewChild('riconfirmmodal', { static: false }) riconfirmmodal: ElementRef;
    @ViewChild('riinspwarningmodal', { static: false }) riinspwarningmodal: ElementRef;
    @ViewChild('previewCriteria', { static: false }) previewCriteriamodal: ElementRef;
    @ViewChild('modifyKeyDataModal', { static: false }) modifyKeyDataModal: ElementRef;
    @ViewChild('purchasingDetails', { static: false }) purchasingDetails: ElementRef;
    @ViewChild("poLineTextAttachment") poLineTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineTextHtmlEditor") poLineTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("poLineHeaderAttachment") poLineHeaderTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineHeaderTextHtmlEditor") poLineHeaderTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("clauseIdNotesTextAttachment") clauseIdNotesTextAttachment: TipAttachmentBarComponent;
    @ViewChild("clauseIdNotesTextHtmlEditor") clauseIdNotesTextHtmlEditorComponent: DxHtmlEditorComponent;
    constructor (public receivingMaintenanceService: ReceivingMaintenanceService, public domain: RiMaintenanceDomain, public tipSharedService: TipSharedService  ) {
        super("riMaintenance", receivingMaintenanceService, domain, tipSharedService);
        this.riMaintenanceService = receivingMaintenanceService;
    }
    ngAfterViewInit(): void {
        this.domain.riconfirmmodal = this.riconfirmmodal;
        this.domain.previewCriteriamodal = this.previewCriteriamodal;
        this.domain.modifyKeyDataModal = this.modifyKeyDataModal;
        this.domain.purchasingDetails = this.purchasingDetails;
        this.domain.poLineTextAttachment = this.poLineTextAttachment;
        this.domain.poLineTextHtmlEditorComponent = this.poLineTextHtmlEditorComponent;
        this.domain.poLineHeaderTextAttachment = this.poLineHeaderTextAttachment;
        this.domain.poLineHeaderTextHtmlEditorComponent = this.poLineHeaderTextHtmlEditorComponent;
        this.domain.clauseIdNotesTextAttachment = this.clauseIdNotesTextAttachment;
        this.domain.clauseIdNotesTextHtmlEditorComponent = this.clauseIdNotesTextHtmlEditorComponent;

    }
    ngOnInit(): void {
        super.onInit();
        this.findFormLoaded = {};
        this.domain.isScreenReadOnly = true;
        this.createInspOrigin = 'R';

        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }

        if (!this.vari) {
        this.initLanguage();
        }


      
        
        if (this.userData && this.userData.menuAccessMap["RIfrmRiRecord70"] && this.userData.menuAccessMap["RIfrmRiRecord70"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (!this.tipSharedService.stateInfoService.stateInfo?.previousState.includes('rimaintenance')) {
            this.clearSourceInspQueryCheckBox();
        }
        if (this.tipSharedService.uiRouter.globals.current.name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        }

        if (this.tipSharedService.uiRouter.globals.current.name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
        }

        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.dataService.returnLanguage();
        });



        this.domain.allAttachmentBarSettings = [];

        super.activate();
        //TODO: have to fix what will be the error message.
        this.validateUnAuthorizedMBUAccess("RIfrmRiRecord70","");
    
    }
    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    getKeyDataGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.riMaintenanceService.getModifyKeyDataColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            
            let dataGrid = this.domain.keyDataGrid.getGridInstance();

            // if (this.keyDataCurrentData.length > 0) {
            //     let filter = dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);
            //     let sortOptions = dataGrid.getDataSource().sort();

            //     let lastSelectedRow = self.currentSelectedKeyData;
            //     let keys = dataGrid.getSelectedRowKeys();
            //     if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
            //         e.component.selectRowsByIndexes(0);
            //         self.riMaintenanceModifyKeyResultRowData = e.component.getSelectedRowsData(0)[0];
            //         if (self.riMaintenanceModifyKeyResultRowData) {
            //             this.currentSelectedKeyData = self.riMaintenanceModifyKeyResultRowData;
            //         }
            //     } else if (lastSelectedRow) {
            //         this.changeSelectedKeyData();
            //     }

            //     self.keyDataMapSource.filter(filter ? filter : null);
            //     self.keyDataMapSource.sort(sortOptions ? sortOptions : null);

            //     self.currentKeyDataResults = self.keyDataMapSource.store()._array;

            //     if (filter || sortOptions) {
            //         self.keyDataMapSource.load()
            //             .done(function (items) {
            //                 $log.info('My filtered datasource', items);
            //                 self.currentKeyDataResults = items;
            //                 if (!self.firstRITraceableResultLoad) {
            //                     self.currentSelectedKeyDataIndex = 0;
            //                     self.currentSelectedKeyData = self.currentKeyDataResults[self.currentSelectedKeyDataIndex];
            //                     self.changeSelectedKeyData();
            //                 } else {
            //                     self.firstRITraceableResultLoad = false;
            //                 }
            //             });
            //     }
            // }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // TODO
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'manufacturer') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.manufacturer) {
        //                     container.append(`${options.data.manufacturer} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})"></i>`)(self.scope));
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.manufacturer,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                         }
        //                     });
        //                 let template = "";
        //                 template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})">`;
        //                 template += `</i>`;
        //                 cellElement.append(self.$compile(template)(self.scope));
        //             };
        //         }
        //     });
        // };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedKeyData = e.data;
                this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };
        gridConfig.onRowUpdated = (e) => {
            this.keyDataModified = true;
        };
        gridConfig.onEditorPreparing = (e) => {
            this.currentSelectedKeyData = e.row.data;
            this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
            this.changeSelectedKeyData();
        };
        return gridConfig;
    }

    prevRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentRiMaintenanceGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.length - 1;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

   

    allowFirst() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }


    riSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.getSIConfig(params)
            .subscribe(result => {
                if (result.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', {
                        "data": result.message
                    });
                } else {
                    this.domain.setRiSetup(result.riSetup);
                }
            });
    }

    getPwAdmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom (this.receivingMaintenanceService.getSiPwAdmin(params))
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', {
                        "data": data.message
                    });
                } else {
                    this.domain.setRiPwAdmin(data.riPwAdmin);
                    this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
                }
            });
    }

    checkNavigationValidity(transitionInfo?: StateTransitionInfo) {
        let tabs = [ "rimaintenanceidentification", "rimaintenancedatedetail", "rimaintenanceclausecode", "rimaintenancetraceablecodes" ];
        for (let tab of tabs) {
            
         if (transitionInfo.goingToState.includes(tab)) {
                 return true;
            }
        }
        return !this.domain.recordIsEdited;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (!this.checkNavigationValidity(transitionInfo) || this.domain.subrecordIsEdited) {
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    

   

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled == 'T');
    }

    createRecord() {
        if (!this.domain.isIdentificationTabEdited) {
            this.createInspOrigin = 'R';
            if (this.domain.riSetup.activateSrcInsp == 'T') {
                ($(this.createRiModal.nativeElement) as any).modal('show');

            } else {
                this.doCreateRecord();
            }
        }
    }

    doCreateRecord() {
        if (this.createInspOrigin != 'S') {
            let params: any ={
                "createNewRecord": true,
                "createInspOrigin": this.createInspOrigin
            };
            this.tipSharedService.uiRouter.stateService.go('app.rimaintenance.rimaintenanceidentification', params, { "reload": 'app.rimaintenance.rimaintenanceidentification' });
        } else {
            this.findFormLoaded.tipsourcecreate = true;
            setTimeout(() => {
                openSourceCreateModal(this);
            }, 0);
        }
    }

    siCreateCallback (data) {
        this.findFormLoaded.tipsourcecreate = false;
        this.domain.currentSelectedRI = { "risn": data.risn };
        this.initializeRiRecord().then(() => {
            this.tipSharedService.uiRouter.stateService.go('app.rimaintenance.rimaintenanceidentification', {});
        });
    }

   

   

    // Transaction Validation part

  


    isTraceControlled() {
        if (!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    

   

    

    clearSourceInspQueryCheckBox() {
        this.domain.queryCheckBoxData.waitingSourceInspection = false;
        this.domain.queryCheckBoxData.startedSourceInspection = false;
        this.domain.queryCheckBoxData.completedSourceInspection = false;
    }

   
}



