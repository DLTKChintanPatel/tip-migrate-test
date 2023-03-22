// Delete file
// import $log from 'hlog';
// import lodash from "lodash";
// import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
// import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
// import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
// import { SupplierMasterService } from "../supplierMaster.svc";
// import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
// import { SmSupplierRecoveryService } from "./smSupplierRecovery.service";
// import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
// import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
// import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
// import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
// import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

// @Component({
//     selector: 'sm-supplier-recovery',
//     templateUrl: './smSupplierRecovery.html'
// })
// export class SmSupplierRecoveryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
//     smSupplierRecoveryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
//     smSupplierRecoveryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
//     smSupplierRecoveryGridConfig: TipGridConfig<any>;
//     smSupplierRecoveryGridHelper: GridHelper;
//     smSupplierRecoveryGridData: any[];
//     smTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
//     smTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
//     smTypeListGridConfig: TipGridConfig<any>;
//     smTypeListGridHelper: GridHelper;
//     smTypeListGridData: any[];
//     smRowData: any;
//     stateName: any;
//     gridCanEdit: boolean;
//     userCanEdit: boolean;
//     isSmSuppRecoveryViewOnly: boolean;
//     @ViewChild('smSupplierRecoveryGrid') smSupplierRecoveryGrid: GridComponent;
//     @ViewChild('smTypeListGrid') smTypeListGrid: GridComponent;
    
//     constructor(public smSupplierRecoveryService: SmSupplierRecoveryService, domain: SupplierMasterDomainNew,
//         tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
//         super("smSupplierRecovery", domain, tipSharedService, notificationService, supplierMasterService);
//     }

//     ngOnInit(): void {
//         super.onInit();
//         this.smSupplierRecoveryGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_SUPPLIER_RECOVERY_GRID_CONTAINER;
//         this.smSupplierRecoveryGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_SUPPLIER_RECOVERY_GENERIC_NAME;
//         this.smTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_SM_TYPE_LIST_GRID_CONTAINER;
//         this.smTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_SM_TYPE_LIST_GENERIC_NAME;
//         this.isSmSuppRecoveryViewOnly = false;
//         this.gridCanEdit = true;
//         if (this.domain.getSMList().length > 0) {
//             this.smSupplierRecoveryGridData = this.domain.getSMList();
//         } else {
//             this.loadSMListGrid();
//         }
//         this.activate();
//     }

//     ngOnDestroy(): void {
//         super.onDestroy();
//     }

//     ngAfterViewInit(): void {
//         this.smSupplierRecoveryGridHelper = new GridHelper(this.dataService, this.smSupplierRecoveryGridContainer, this.smSupplierRecoveryGenericName, this.smSupplierRecoveryGrid.getGridInstance());
//         this.smTypeListGridHelper = new GridHelper(this.dataService, this.smTypeListGridContainer, this.smTypeListGenericName, this.smTypeListGrid.getGridInstance());
//         this.smSupplierRecoveryGridConfig = this.getListGridConfig();
//         this.smTypeListGridConfig = this.getSmTypeListGrid();
//     }

//     activate() {
//         super.activate();
//         this.applyMenuItemAccess();
//     }

//     applyMenuItemAccess() {
//         /*Based on menu item access set following flag
//           For accessType == "E" default permissions will apply*/
//         if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
//             this.setScreenViewOnly();
//         }
//     }

//     /**Set screen in view only mode */
//     setScreenViewOnly() {
//         this.isSmSuppRecoveryViewOnly = true;
//         this.gridCanEdit = false;
//     }

//     getListGridConfig() {
//         let gridConfig = GridComponent.getGridDefaultConfig();   ////Load default config from Grid Component
//         gridConfig['columns'] = this.smSupplierRecoveryService.getListGridColumns(this.vari[0]);
//         gridConfig['editing'] = {
//             "mode": 'row'
//         };
//         gridConfig['bindingOptions'] = {
//             "dataSource":            'vm.results',
//             'editing.allowUpdating': false,
//             'editing.allowDeleting': false,
//             'editing.allowAdding':   false,
//         };
//         let superOnContentReady = gridConfig['onContentReady'];
//         gridConfig['onContentReady'] = ( e ) => {
//             $log.info( 'onContentReady', e );
//             superOnContentReady(e);
//             let keys = e.component.getSelectedRowKeys();
//             if (keys.length == 0) {
//                 e.component.selectRowsByIndexes([0]);
//                 this.smRowData = e.component.getSelectedRowsData(0)[0];
//                 if (this.smRowData) {
//                     let defer = this.getSM(this.smRowData);
//                     defer.then(data => {
//                         if (!data.message) {
//                             this.domain.setDomainData(data);
//                             let rowData = data.smResults;
//                             super.setHeaderInfo(rowData);
//                         }
//                     });
//                 }
//             }
//         };
//         gridConfig['onSelectionChanged'] = (e) => {
//             $log.info('onSelectionChanged', e);
//         };
//         gridConfig['onRowClick'] = (e) => {
//             $log.info('onRowClick', e);
//             if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
//                 let defer = this.getSM(e.data);
//                 defer.then(data => {
//                     $log.info('Received Selected Row Data: ', data);
//                     if (data.message) {
//                         this.uiRouter.stateService.go('error', { "data": data.message });
//                     } else {
//                         if (data) {
//                             this.domain.setDomainData(data);
//                             this.navigateToIdentificationTab(data.smResults);
//                         }
//                     }
//                 });
//             }
//         };
//         gridConfig['onRowRemoving'] = (e) => {
//             $log.info('onRowRemoving', e);
//         };
//         gridConfig['onInitNewRow'] = (e) => {
//             $log.info('onInitNewRow', e);
//         };
//         return gridConfig;
//     }

//     getSmTypeListGrid() {
//         let gridConfig = GridComponent.getGridDefaultConfig();   ////Load default config from Grid Component
//         gridConfig['columns'] = this.smSupplierRecoveryService.getSmTypeListGridColumns(this.vari[0]);
//         gridConfig['editing'] = {
//             "mode": 'row'
//         };
//         let superOnContentReady = gridConfig['onContentReady'];
//         gridConfig['onContentReady'] = ( e ) => {
//             $log.info( 'onContentReady', e );
//             superOnContentReady(e);
//             let keys = e.component.getSelectedRowKeys();
//             if (keys.length == 0) {
//                 e.component.selectRowsByIndexes([0]);
//                 //// this.caType = e.component.getSelectedRowsData(0)[0];
//                 //// if(this.caType){
//                 ////     this.getCA(this.caType);
//                 //// }
//             }
//         };
//         gridConfig['onSelectionChanged'] = (e) => {
//             $log.info('onSelectionChanged', e);
//         };
//         gridConfig['onRowClick'] = (e) => {
//             $log.info('onRowClick', e);
//         };
//         return gridConfig;
//     }

//     loadSMListGrid() {
//         this.smSupplierRecoveryGridData = this.smSupplierRecoveryService.getSMListData()
//             .then(data => {
//                 $log.info('Received: ', data);
//                 if (data.message) {
//                     this.uiRouter.stateService.go('error', { "data": data.message });
//                 } else {
//                     this.smSupplierRecoveryGridData = data.smresponseDTO;
//                     this.smPwadmin = data.smPwadmin;
//                     this.domain.setSmPwadmin(this.smPwadmin);
//                     //// this.domain.setCAList(this.caListGridData);
//                 }
//             });
//     }

//     ////**Get all the data to process CA and store into domain for use in another tabs*/
//     getSM(rowData) {
//         return this.smSupplierRecoveryService.getSmData(rowData);
//     }

//     createSM() {
//         ////Clear domain data
//         this.smTypeListGridConfig = this.getSmTypeListGrid();
//         this.smSupplierRecoveryService.getSmTypeList()
//             .then(data => {
//                 $log.info('Received: ', data);
//                 if (data.message) {
//                     this.uiRouter.stateService.go('error', { "data": data.message });
//                 } else {
//                     this.smTypeListGridData = data.smTypes;
//                     //// this.domain.setCAList(this.caListGridData);
//                 }
//             });
//         showModal('#SmTypeSelect');
//         //// this.domain.setDomainData([]);
//         //// this.navigateToIdentificationTab();
//     }

//     navigateToIdentificationTab(rowData) {
//         let params = { "auditDTO": rowData, "fromState": this.fromState };
//         $log.info('navigateToCaIdentification', params);
//         super.setHeaderInfo(rowData);
//         this.navigateToIdentification(params);
//     }

//     smTypeSelectOKClick() {
//         $log.info('Submit SM type');
//         let dataGrid = this.smTypeListGrid.getGridInstance();
//         let selectedRows = dataGrid.getSelectedRowsData(0);
//         hideModal('#SmTypeSelect');
//         if (selectedRows.length > 0) {
//             let smType = selectedRows[0];
//             this.domain.clear();
//             this.domain.setSmType(smType);
//             this.navigateToIdentification();
//         }
//     }
// }