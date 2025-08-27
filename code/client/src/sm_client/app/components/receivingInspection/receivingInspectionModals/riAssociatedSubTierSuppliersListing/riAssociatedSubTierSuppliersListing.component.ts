// LINT_TAG 20EFD5D8DD493A7C400E5C1C2632D8D925916880A3B964B3DEDE8024DA1DB5D6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { RIAssociatedSubTierSuppliersListingService } from './riAssociatedSubTierSuppliersListing.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
    selector: 'ri-associated-subtier-suppliers-listing-modal',
    templateUrl: './riAssociatedSubTierSuppliersListing.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class RiAssociatedSubTierSuppliersListing  extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    @Input() lang: any;
    @Output() cancelfunction= new EventEmitter<any>();
    @Output() okfunction= new EventEmitter<any>();
    assocaitedSubTierSuppliersGridConfig: TipGridConfig<any>;
    associatedSubTierSuppliersGridContainer: string;
    associatedSubTierSuppliersGridGenericName: string;
    isCreatingNewRecord: boolean;
    allValidSupplier: any[];
    screenName: string;
    selectedSubTierRecordIndex: number;
    selectedSubTierRecord:any;
    id: number;
    isFirstTime: boolean;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>()
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    @ViewChild('selectassociatedsubtiersupplier', { static: false }) selectassociatedsubtiersupplier: ElementRef;

    constructor(public riAssociatedSubTierSuppliersListingService:RIAssociatedSubTierSuppliersListingService, public notificationService: NotificationService, public domain: ReceivingInspectionDomain, receivingInspectionService: ReceivingInspectionService, tipSharedService: TipSharedService) {
        super("RITraceability", receivingInspectionService, domain, notificationService, tipSharedService);
        
    } 

    ngOnInit(): void {
        super.onInit();
        this.associatedSubTierSuppliersGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER;
        this.associatedSubTierSuppliersGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME;
        this.isCreatingNewRecord = false;
        this.allValidSupplier = [];
       
    }

    ngOnDestroy(): void {
       super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.assocaitedSubTierSuppliersGridConfig = this.getAssociatedSubTierSupplierGridConfig();
    }

    clickOK() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.domain.currentSelectedAssociatedSubTierSuppliers = [];
            if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
                this.domain.riAssociatedSubTierSuppliersGridData.forEach(item => {
                    if (item.associatedToReceipt === true) {
                        this.domain.currentSelectedAssociatedSubTierSuppliers.push(item);
                    }
                });
            }

            this.saveChangesOK(this.domain.currentSelectedAssociatedSubTierSuppliers).then(res => {
                if (res===true) {
                    if (this.screenName === 'RIInitiation') {
                        this.domain.saveRiSubTiersFromInitiation = true;
                        //TODO: don't get this modal.
                        //angular.element('#riinitiationmodal').modal('show');
                        this.okfunction.emit();
                    } else {
                        this.domain.saveRiSubTiersFromInitiation = false;
                        this.okfunction.emit();
                    }
                }
            });
        });
    }

    clickCancel() {
        this.domain.saveRiSubTiersFromInitiation = false;
        this.domain.riAssociatedSubTierSuppliersGridData = [];
        this.cancelfunction.emit();
    }

    getAssociatedSubTierSupplierGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.associatedSubTierSuppliersGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.riAssociatedSubTierSuppliersListingService.getAssociatedSubTierSuppliersGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig['onSelectionChanged'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == 'supplierName') {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.supplierName = args.value;
                };
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                if (e.data.isNew === true) {
                    this.selectedSubTierRecord = e.data;
                    e.component.columnOption("supplierNumber", "allowEditing", true);
                    e.component.columnOption("supplierName", "allowEditing", true);
                } else {
                    e.component.columnOption("supplierNumber", "allowEditing", false);
                    e.component.columnOption("supplierName", "allowEditing", false);
                }
                this.selectedSubTierRecordIndex = this.domain.riAssociatedSubTierSuppliersGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.selectedSubTierRecordIndex]);
            }
        };

        return gridConfig;
    }

    supplierValueChanged(e, options){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        let element = this.getValidSupplierName(options.row.data.supplierNumber);
        if (element) {
            options.data.supplierName = element.vName;
            options.data.supplierStatus = element.supplierStatus;
            options.data.mrpstatus = element.vStatus;
        }
    }

    addNewRecord() {
        this.isCreatingNewRecord = true;
        let newSubTierRecord = {
            "isNew":               true,
            "associatedToReceipt": true,
            "supplierName":        null,
            "tier":                null,
            "supplierNumber":      null,
            "supplierStatus":      null,
            "mrpstatus":           null,
            "businessUnit":        this.userData.businessUnit,
            "siteCode":            this.domain.currentSelectedRI.siteCode,
            "newSubTierId":        this.id++
        };

        this.domain.riAssociatedSubTierSuppliersGridData.push(newSubTierRecord);
        this.selectedSubTierRecord = newSubTierRecord;
        this.selectedSubTierRecordIndex = this.domain.riAssociatedSubTierSuppliersGridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedSubTierRecordIndex]);

        if (this.allValidSupplier == null || this.allValidSupplier.length <= 0) {
            this.getAllValidSupplier();
        }
    }

    getAllValidSupplier() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.tipSharedService.angularDataService.findSupplierList(params).subscribe(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.allValidSupplier = data.gVendorDataList ? data.gVendorDataList : [];
            }
        });
    }

    getValidSupplierName(value) {
        let element = this.allValidSupplier.find(item => {
            if (item.supplierNumber === value) {
                return item;
            }
        });
        return element;
    }

    deleteDisable() {
        let currentSelectedRecord = [];
        let dataGrid = this.dataGrid?.getGridInstance();
        if (dataGrid) {
            currentSelectedRecord = dataGrid.getSelectedRowsData();
        }
        return !(this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0
                    && currentSelectedRecord && currentSelectedRecord.length == 1);
    }

    validateNewRiSubTiers(riSubTierList) {
        let subTierList = riSubTierList.filter(item => (item.isNew && item.associatedToReceipt))
            .map(item => item.supplierNumber);
        if (subTierList.length > 0) {
            let params: any = {
                "supplierNumList": [ ... new Set(subTierList) ],
                "businessUnit":    this.userData.businessUnit
            };
            return firstValueFrom( this.angularDataService.validateGVendor(params).pipe(map(response => response.body))).then(data => {
                if (data.suppliers != null && data.suppliers.length > 0) {
                    riSubTierList.forEach(item => {
                        let supplier = data.suppliers.filter(item2 => item2.vnumber === item.supplierNumber).shift();
                        if (supplier) {
                            item.supplierName = supplier.vname;
                        }
                    });
                }
                this.setSupplierNumberOrName(riSubTierList);
                if (!data.isValid && data.message == "THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE") {
                    let warnMessage = this.vari[0].THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE;
                    return this.tipSharedService.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            return false;
                        }
                    });
                } else if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);                   
                    return false;                    
                } else if (data.isValid) {
                    return true;                   
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve(true);
            });
        }
    }

    setSupplierNumberOrName(riSubTierList) {
        return new Promise( (resolve, reject) => {
            for (let i = 0; i < riSubTierList.length; i++) {
                let item = riSubTierList[i];
                if (isNullOrEmpty(item.supplierNumber)) {
                    item.supplierNumber = item.supplierName.substring(0, 29).toUpperCase();
                }
                if (isNullOrEmpty(item.supplierName)) {
                    item.supplierName = item.supplierNumber;
                }
            }
            resolve(true);
        });
    }

    checkSupplierNumberOrName(riSubTierList) {
        let valid = true;
        for (let i = 0; i < riSubTierList.length; i++) {
            let item = riSubTierList[i];
            if (isNullOrEmpty(item.supplierNumber) && isNullOrEmpty(item.supplierName)) {
                valid = false;
                break;
            }
        }

        return new Promise((resolve, reject) => {
            if (valid === false) {
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_SUPPLIER_NUMBER_OR_SUPPLIER_NANE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        resolve(false);
                    });
            } else {
                resolve(true);
            }
        });
    }

    saveChangesOK(riSubTierList) {
        return this.checkSupplierNumberOrName(riSubTierList).then(res => {
            if (res === true) {
                return this.validateNewRiSubTiers(riSubTierList).then(result =>{
                    return result;
                });
            } else {
                return false;
            }
        });
    }

    deleteSubTier() {
        let currentSelectedRecordToDelete = this.dataGrid.getGridInstance().getSelectedRowsData();
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0
            && currentSelectedRecordToDelete) {
            let index = this.domain.riAssociatedSubTierSuppliersGridData.indexOf(currentSelectedRecordToDelete[0]);
            if (index != -1) {
                this.domain.riAssociatedSubTierSuppliersGridData.splice(index, 1);
            }
        }
    }

    openSupplierFindForm(index) {
        if (this.domain.riAssociatedSubTierSuppliersGridData[index] == this.selectedSubTierRecord) {
            this.supplierFindForm.loadComponent().then(element =>{
                element.showFindForm();
            })
        }
    }

    supplierFindFormGridClickOK(rowData) {
        if (rowData) {
            this.selectedSubTierRecord.supplierNumber = rowData[0].supplierNumber;
            this.selectedSubTierRecord.supplierName = rowData[0].vName;
            this.selectedSubTierRecord.supplierStatus = rowData[0].supplierStatus;
            this.selectedSubTierRecord.mrpstatus = rowData[0].vStatus;
            this.selectedSubTierRecord.businessUnit = rowData[0].businessUnit;
        }
    }

    openRIAssociatedSubTierSuppliersListingModal(screenName?: string) {
        ($(this.selectassociatedsubtiersupplier.nativeElement) as any).modal('show');
        this.isFirstTime = true;
        this.screenName = screenName;
        this.id = 0;
    }
}

