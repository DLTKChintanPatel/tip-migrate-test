'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, OnDestroy, OnInit, output, signal, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RITraceabilityService } from './RITraceability.service';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';

@Component({
    selector: 'ri-traceability-modal',
    templateUrl: './RITraceability.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipDateFieldComponent,
        TipTrimSpaceDirective,
        ManufacturerFindFormComponent
    ]
})
export class RITraceability extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    saveEvent = output<any>();
    cancelTraceableModal = output<void>();
    riTraceabilityGridContainer: string;
    RIAddRemoveTraceabilityGridGenericNameNonSerialized: string;
    RIAddRemoveTraceabilityGridGenericNameSerialized: string;
    riTraceGridCanEdit: boolean;
    RiTraceCount: number;
    riDomain: ReceivingInspectionProcessDomain;
    isViewOnly: boolean;
    disableInventoryItemNumberField: boolean;
    riTraceGridData = signal<RiTransact[]>([]);
    inventoryItemNumber: string;
    manufacturerDesc: string;
    traceabilityTitle: string;
    ipTraceGridConfig: TipGridConfig<RiTransact>;
    hostLot: boolean;
    hostDate: boolean;
    hostHeat: boolean;
    hostTrace: boolean;
    hostSerial: boolean;
    hostSystem: boolean;
    dateCode: string;
    lotCode: string;
    heatCode: string;
    traceCode: string;
    shelfLifeExpire: string;
    manufacturer: string;
    currentSelectedTrace: RiTransact;
    clickedRow: RiTransact;
    hostInventoryItemNumber: boolean;
    gridHelper: GridHelper;

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    manufacturerFindFormSignal = viewChild(ManufacturerFindFormComponent);

    dataGrid = viewChild.required<GridComponent>(GridComponent);
    riTraceabilityModal = viewChild.required<ElementRef>('riTraceabilityModal');

    constructor(public riTraceabilityService: RITraceabilityService,  public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public domain: ReceivingInspectionProcessDomain, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router ) {
        super("RITraceability", receivingInspectionService, domain, notificationService, tipSharedService, true, router);

        this.riDomain = domain;

        effect(() => {
            const element = this.manufacturerFindFormSignal();
            if (element) {
                this.manufacturerFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.riTraceabilityGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_ADD_REMOVE_TRACEABILITY_GRID_CONTAINER;
        this.RIAddRemoveTraceabilityGridGenericNameNonSerialized = GRID_CONTAINERS_GENERIC_NAMES.RI_ADD_REMOVE_TRACEABILITY_NONSERIALIZED_GENERIC_NAME;
        this.RIAddRemoveTraceabilityGridGenericNameSerialized = GRID_CONTAINERS_GENERIC_NAMES.RI_ADD_REMOVE_TRACEABILITY_SERIALIZED_GENERIC_NAME;
  
        this.riTraceGridCanEdit = true; 
        this.RiTraceCount = 0;
      
        this.isViewOnly = false;
        this.disableInventoryItemNumberField = false;
        if (this.domain && this.domain.isScreenReadOnly) {
            this.isViewOnly = true;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.riTraceabilityGridContainer, this.RIAddRemoveTraceabilityGridGenericNameSerialized, this.dataGrid().getGridInstance());
    }

    populateGridIfMultipleShipment() {  //Populate the grid with host number so quantity gets delivered to host correctly, If user want to split the qty within a host order number then it can be done in RI Result screen
        if (this.domain.modifiedRiIdentRec.deliveryDateDetail && this.domain.modifiedRiIdentRec.deliveryDateDetail.length > 0 && !this.riTraceGridData().length) {
            for (let shipment of this.domain.modifiedRiIdentRec.deliveryDateDetail) {
                if (shipment.hostOrderNumber) {
                    // CBP -  After discussion with Jim and Alex, added condition to populate host order number for Oracle interface to fix issue with outbound agentfor BAE
                    let hostOrderNumber = this.isHostNumberPopulationRequired() ? shipment.hostOrderNumber : null;
                    let newTrace = {
                        "tempKey":         this.RiTraceCount++,
                        "isNew":           true,
                        "qtySn":           shipment.lotQty,
                        "hostOrderNumber": hostOrderNumber,
                        "shelfLifeExpire": ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null)
                    };
                    this.riTraceGridData.update(arr => [...arr, newTrace]);
                    if (newTrace.tempKey == 0) {
                        this.currentSelectedTrace = newTrace;
                        this.changeSelectedRow();
                    }
                }
            }
        }
    }

    refreshMainGrid() {
        let grid = this.dataGrid()?.getGridInstance();
        if (grid) {
            grid.refresh();
        }
    }

    loadTraceableGrid() {
        setTimeout(() => {
            let self = this;
            this.riTraceGridData.set([]);
            this.refreshMainGrid();
            this.loadTraceFromHost();
            this.traceability();
            let promise;
            if (this.domain && this.domain.modifiedRiIdentRec) {
                if (this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.transactList) {
                    let params = {
                        'receiverNum':  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                        'businessUnit': this.domain.modifiedRiIdentRec.riRecord.businessUnit
                    };
                    promise = this.riTraceabilityService.getRiTransactList(params).subscribe(data => {
                        this.domain.modifiedRiIdentRec.transactList = data.riTransactList;
                        this.riTraceGridData.set(data.riTransactList || []);
                    });
                } else {
                    this.riTraceGridData.set(this.objectIsEmpty(this.domain.modifiedRiIdentRec.transactList) ? [] : lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList));
                    promise = new Promise((resolve)=>{
                         resolve([]);
                    });
                }
            } else {
                this.riTraceGridData.set([]);
                promise = new Promise((resolve)=>{
                    resolve([]);
               });
            }
            promise.then(() => {
                this.populateGridIfMultipleShipment();
                setTimeout(function () {
                    let dataGrid = this.dataGrid()?.getGridInstance();

                    if (dataGrid) {
                        dataGrid.beginUpdate();

                        if (self.isSerialized()) {
                            dataGrid.columnOption("beginningSn", "visible", true);
                        } else {
                            dataGrid.columnOption("beginningSn", "visible", false);
                        }
                        dataGrid.columnOption("dateCode", "allowEditing", !self.hostDate);
                        dataGrid.columnOption("heatCode", "allowEditing", !self.hostHeat);
                        dataGrid.columnOption("inventoryItemNumber", "allowEditing", !self.hostInventoryItemNumber);
                        dataGrid.columnOption("lotCode", "allowEditing", !self.hostLot);
                        dataGrid.columnOption("traceCode", "allowEditing", !self.hostTrace);
                        dataGrid.columnOption("systemLot", "allowEditing", !self.hostSystem);
                        dataGrid.columnOption("shelfLifeExpire", "allowEditing", self.domain.riSetup.editExpirDate == 'T' ? true : false);

                        dataGrid.endUpdate();
                        dataGrid.refresh();
                    }

                    self.clearTraceableFields();
                }, 0);
            });
        }, 0);
    }

    loadTraceFromHost() {
        this.hostLot = false;
        this.hostDate = false;
        this.hostHeat = false;
        this.hostTrace = false;
        this.hostSerial = false;
        this.hostSystem = false;
        this.hostInventoryItemNumber = false;
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.traceFromHost) {
            let tfh = this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
            if ( tfh.find( item => {
                return item.trim() === 'LOT';
            })) {
                this.hostLot = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'DATE';
            })) {
                this.hostDate = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'HEAT';
            })) {
                this.hostHeat = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'TRACE';
            })) {
                this.hostTrace = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'SERIAL';
            })) {
                this.hostSerial = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'SYSTEM';
            })) {
                this.hostSystem = true;
            }
            if ( tfh.find( item => {
                return item.trim() === 'INVENTORY';
            })) {
                this.hostInventoryItemNumber = true;
            }
        }
    }

    clearTraceableFields() {
        this.dateCode =  '';
        this.lotCode =  '';
        this.heatCode =  '';
        this.traceCode = '';
        this.shelfLifeExpire = ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null);
        this.manufacturer = '';
    }

    clickOK() {
        let dataGrid = this.dataGrid()?.getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (this.validateQty()) {
                if (this.domain.initiationRecordsSavedLocally) {
                    this.saveTransactListLocally();
                    this.updateRiRecordLocally(this.riTraceGridData(), false);
                } else {
                   let response = {
                    "data": lodash.cloneDeep(this.riTraceGridData()),
                    "deleteMissing": true
                   }
                   this.saveEvent.emit(response);

                }
            }
        });
    }

    manufacturerValueChanged(e, options){
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }

    clickCancel() {
        this.riTraceGridData.set([]);
        this.clearTraceableFields();
        let dataGrid = this.dataGrid()?.getGridInstance();
        dataGrid.refresh();
        if (this.cancelTraceableModal && !this.domain.initiationRecordsSavedLocally) {
            this.cancelTraceableModal.emit(undefined);
        }
    }

    saveTransactListLocally() {
        this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.riTraceGridData());
    }

    validateQty() {
        let qtySum: any = 0;
        const gridData = this.riTraceGridData();
        if (gridData) {
            //floating numbers causing total be round wrong
            let decimalPercision = 0;
            for (let rowIndex = 0; rowIndex < gridData.length; rowIndex++) {
                if (!gridData[rowIndex].qtySn || gridData[rowIndex].qtySn == 0) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().QTY_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    qtySum += gridData[rowIndex].qtySn;
                    //floating numbers causing total be round wrong -- checking decimal percision to round out floating point
                    if (!isFinite(gridData[rowIndex].qtySn)) return 0;
                    var e = 1, p = 0;
                    while (Math.round(gridData[rowIndex].qtySn * e) / e !== gridData[rowIndex].qtySn) {
                        e *= 10; p++;
                    }
                    if (p > decimalPercision) {
                        decimalPercision = p;
                    }
                }
            }
            qtySum = qtySum.toFixed(decimalPercision);
            if (qtySum > this.domain.modifiedRiIdentRec.riRecord.lotQty) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().SUM_OF_QTY_LESS_OR_EQUAL_LOT_WITH_QTYS.replace('%1%', qtySum).replace('%2%', this.domain.modifiedRiIdentRec.riRecord.lotQty), this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    defaultTraceable() {
        let inventoryItemNumberCount = this.riTraceGridData().filter((f) => f.inventoryItemNumber == this.inventoryItemNumber);
        if ( inventoryItemNumberCount.length > 0 ) {
            let dataGrid = this.dataGrid()?.getGridInstance();
            let row = dataGrid.getSelectedRowsData();
            if (row[0].inventoryItemNumber != this.inventoryItemNumber) {
                this.warningMessage = this.lang().RI_INVENTORY_ITEM_NUMBER_DUPLICATE;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        if (this.riTraceGridData) {
            let dataGrid = this.dataGrid()?.getGridInstance();
            let rows = dataGrid.getSelectedRowsData();
            for (let i = 0; i < rows.length; i++) {
                let row = rows[i];
                if ( !this.hostDate) {
                    row.dateCode = this.dateCode ? this.dateCode.toUpperCase() : row.dateCode;
                }
                if (!this.hostLot) {
                    row.lotCode = this.lotCode ? this.lotCode.toUpperCase() : row.lotCode;
                }
                if (!this.hostHeat) {
                    row.heatCode = this.heatCode ? this.heatCode.toUpperCase() : row.heatCode;
                }
                if (!this.hostInventoryItemNumber) {
                    row.inventoryItemNumber = this.inventoryItemNumber ? this.inventoryItemNumber.toUpperCase() : row.inventoryItemNumber;
                }
                if (this.domain.riSetup.editExpirDate == 'T') {
                    row.shelfLifeExpire = this.shelfLifeExpire ? this.shelfLifeExpire : row.shelfLifeExpire;
                }
                if (!this.isSerialized()) {
                    if (this.manufacturer) {
                        row.manufacturer = this.manufacturer;
                        row.manufacturerDesc = this.manufacturerDesc;
                    }
                    if (!this.hostTrace) {
                        row.traceCode = this.traceCode ? this.traceCode : row.traceCode;
                    }
                }
            }
            this.clearTraceableFields();
            dataGrid.refresh();
        }
    }

    traceability() {
        if (this.isSerialized()) {
            // TODO: Fix hlog usage - $log.info("traceability serialized screen");
            this.traceabilityTitle = this.lang().SERIALIZED_TRACEABLE_TITLE;
        } else {
            // TODO: Fix hlog usage - $log.info("traceability non-serialized screen");
            this.traceabilityTitle = this.lang().NONSERIAL_TRACEABLE_TITLE;
        }
        if (!this.ipTraceGridConfig) {
            this.ipTraceGridConfig = this.getTraceGridConfig(this.lang(), true);
        }
    }

    getTraceGridConfig(lang, isSerialized) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riTraceabilityGridContainer);
        gridConfig.columns = this.riTraceabilityService.getAllColumns(lang, this.domain.riSetup);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": !this.isViewOnly,
        };
        gridConfig.height = 360;
        gridConfig.selection = {
            "mode":           'multiple',
            "allowSelectAll": true,
            "selectAllMode":  'allPages'
        };
       
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };

        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.lotCode ) {
                e.newData.lotCode = e.newData.lotCode ? e.newData.lotCode.toUpperCase() : null;
            }
            if ( e.newData.dateCode ) {
                e.newData.dateCode = e.newData.dateCode ? e.newData.dateCode.toUpperCase() : null;
            }
            if ( e.newData.heatCode ) {
                e.newData.heatCode = e.newData.heatCode ? e.newData.heatCode.toUpperCase() : null;
            }
            if (e.newData.inventoryItemNumber) {
                let gridCountInventoryItemNumber = this.riTraceGridData().filter((f) => f.inventoryItemNumber == e.newData.inventoryItemNumber);
                if (gridCountInventoryItemNumber.length > 0) {
                    e.newData.inventoryItemNumber = null;
                    // Going to need to create a custom warning modal for this.
                    this.warningMessage = this.lang().RI_INVENTORY_ITEM_NUMBER_DUPLICATE;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            if ( e.data.lotCode ) {
                e.data.lotCode = e.data.lotCode ? e.data.lotCode.toUpperCase() : null;
            }
            if ( e.data.dateCode ) {
                e.data.dateCode = e.data.dateCode ? e.data.dateCode.toUpperCase() : null;
            }
            if ( e.data.heatCode ) {
                e.data.heatCode = e.data.heatCode ? e.data.heatCode.toUpperCase() : null;
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedTrace = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 1) {
                this.inventoryItemNumber = null;
                this.disableInventoryItemNumberField = true;
            } else {
                this.disableInventoryItemNumberField = false;
            }
        };

        gridConfig.onEditingStart = (row) => {
            this.currentSelectedTrace = row.data;
            this.changeSelectedRow();
            if ((row.data.action && row.data.action != 'O') || (
                this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.traceFromHost && !this.isRIFromHostAndTracedByInventory() && row.column && row.column.dataField == 'qtySn')) {
                row.cancel = true;
            }
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            // TODO: Fix hlog usage - $log.debug('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectAll();
            }
        };
        
	    gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRows([this.currentSelectedTrace], false);
    }

    addTraceRow() {
        let dataGrid = this.dataGrid()?.getGridInstance();

        if (!this.shelfLifeExpire) {
            this.shelfLifeExpire =
            ((this.domain.modifiedRiIdentRec) ? this.domain.modifiedRiIdentRec.calculatedShelfLifeExpirationDate : null);
        }

        let newTrace = {
            "tempKey":         this.RiTraceCount++,
            "shelfLifeExpire": this.shelfLifeExpire,
            "isNew":           true
        };
        this.riTraceGridData.update(arr => [...arr, newTrace]);
        this.currentSelectedTrace = newTrace;
        dataGrid.refresh();
        this.changeSelectedRow();
    }

    removeTraceRow() {
        let dataGrid = this.dataGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        const gridData = this.riTraceGridData();
        let idx = gridData.findIndex(function (tran) {
            return tran === selectedRows[0];
        });
        if (gridData[idx]
            && (gridData[idx].action == 'O' || gridData[idx].isNew)
            && (gridData[idx] && !gridData[idx].hostOrderNumber)
            && !gridData[idx].beginningSn) {
            this.riTraceGridData.update(arr => arr.filter((_, i) => i !== idx));
            dataGrid.refresh();
        }
    }

    openManufacturerFindForm(rowIndex = null) {
        if (!this.isViewOnly) {
            if (rowIndex != null) {
                this.clickedRow = this.riTraceGridData[rowIndex];
            } else {
                this.clickedRow = null;
            }
            this.manufacturerFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }
    manufacturerFindFormGridClickOK(data) {
        if (data && data.length > 0) {
            let record = data[0];
            if (this.clickedRow) {
                this.clickedRow.manufacturer = record.manufacturer;
                this.clickedRow.manufacturerDesc = record.manufacturerDesc;
            } else {
                this.manufacturer = record.manufacturer;
                this.manufacturerDesc = record.manufacturerDesc;
            }
        }
    }

    cantDeleteTrace() {
        let dataGrid = this.dataGrid()?.getGridInstance();
        let selectedRows = isNullOrUndefined(dataGrid) ? [] : dataGrid.getSelectedRowsData();
        if (isNullOrUndefined(selectedRows) || selectedRows.length < 1) {
            return true;
        }

        let cantDelet = false;
        for (let row of selectedRows) {
            cantDelet = this.isSerialized() || (row && row.action && row.action != 'O') || (row && row.hostOrderNumber);
            if (cantDelet) {
                break;
            }
        }
        return cantDelet;
    }

    isRIFromHostAndTracedByInventory() {
        let traceFromHost = this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
        return traceFromHost.find(item => item.trim() == "LOT") && this.domain.modifiedRiIdentRec.traceByInventoryItemNumber === "T";
    }
    openRITraceabilityModal(childModal, parentDomain?:any) {
           console.log('[RITraceability] openRITraceabilityModal called', { childModal, parentDomain });
           console.log('[RITraceability] riTraceabilityModal signal:', this.riTraceabilityModal());

           this.riTraceGridData.set([]);
           if (childModal) {
               console.log('[RITraceability] Setting modal with backdrop false');
               ($(this.riTraceabilityModal().nativeElement) as any).modal({ "backdrop": false } );
           }

           console.log('[RITraceability] Showing modal');
           ($(this.riTraceabilityModal().nativeElement) as any).modal('show');

           this.domain = parentDomain ? parentDomain : this.riDomain;

           console.log('[RITraceability] Loading traceable grid');
           this.loadTraceableGrid();
       }
}

