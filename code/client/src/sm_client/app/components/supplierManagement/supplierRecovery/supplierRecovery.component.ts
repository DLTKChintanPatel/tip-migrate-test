// LINT_TAG 96E5190860FC0FE408D9D30BB88271429981BFFE1F1AD04E6646BAB6DCC2FF54
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import DataSource from 'devextreme/data/data_source';
import dxDataGrid from 'devextreme/ui/data_grid';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LazyLoadedChildHelper } from '../../../sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import BaseComponentController from '../../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {SupplierMasterDomainNew} from '../../supplierMaster/supplierMasterNew.domain';
import { getAllSortOptions, GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SupplierRecoveryDomain } from './supplierRecovery.domain';
import { SupplierRecoveryService } from './supplierRecovery.service';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { SupplierRecoveryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierRecoveryRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
	selector: 'supplier-recovery',
    templateUrl: './supplierRecovery.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        CorrectiveActionFindFormComponent,
        SupplierFindFormComponent
    ],})
export class SupplierRecoveryComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: SupplierRecoveryDomain;
    supplierMasterDomain: SupplierMasterDomainNew;
    supplierRecoveryService: SupplierRecoveryService;
    messageDialogBoxService: MessageDialogBoxService;
    tipSharedService: TipSharedService;
    supplier: string;
    canumber: string;
    refNumber: string;
    docTypes: string;
    sqmData: any[];
    lineRemarks: string;
    availableDocTypes: any[];
    gridListContainer: string;
    gridListGenericName: string;
    supplierMRUValues: any;
    caNumberMRUValues: any;
    angularDataService: AngularDataService;
    gridListConfig: TipGridConfig<any>;
    gridcanedit: boolean;
    delimiter: any;
    specificRemarksAttachSettings: any;
    userCanEdit: boolean;
    isFromSupplierMaster: boolean;
    firstLoad: boolean;
    originalGridData: any[];
    gridSettings: {};
    mapSourceGridData: any[];
    currentRecordIndex: number;
    currentSelectedRecord: any;
    mapSource: DataSource<any, any>;
    navigationService: NavigationService;
    gridListHelper: GridHelper;
    menuAccessKey: string;
    @ViewChild('gridDataComponent') gridDataComponent: GridComponent;
    @ViewChild(CorrectiveActionFindFormComponent) correctiveActionFindFormComponent: CorrectiveActionFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    @ViewChild('specRemarkTextContainer') specRemarkTextContainer: DxHtmlEditorComponent;

    constructor(supplierRecoveryService: SupplierRecoveryService, supplierRecoveryDomain: SupplierRecoveryDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, supplierMasterDomain: SupplierMasterDomainNew, private router: Router, private activatedRoute: ActivatedRoute){
        super("supplierRecovery", angularDataService, navigationService, supplierRecoveryDomain,  tipSharedService);
        this.domain = supplierRecoveryDomain;
        this.supplierMasterDomain = supplierMasterDomain;
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;
        this.supplierRecoveryService = supplierRecoveryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.returnLanguage();
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = "";
        this.sqmData = [];
        this.lineRemarks = "";
        this.availableDocTypes = [];
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_RECOVERY_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_RECOVERY_GRID_GENERIC_NAME;
    
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.caNumberMRUValues = this.angularDataService.getMRUList("caNumberMRU");
        this.initializeGridData();
        this.activate();

        this.gridcanedit = false;
        this.delimiter = this.supplierRecoveryService.getDelimiter();
        this.specificRemarksAttachSettings = {};
        this.initAttachmentBar();
        this.menuAccessKey = "SRfrmSrSupplierRecovery3";
        const routeParams = this.activatedRoute.snapshot.params;
        if (lodash.size(routeParams.menuAccessKey)) {
            this.menuAccessKey = routeParams.menuAccessKey;
        }

        if (!this.userData?.menuAccessMap || !this.userData.menuAccessMap[this.menuAccessKey]) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Recovery";
            this.router.navigate(['/error'], { queryParams: { "data": this.warningMessage } });
        } else if (this.userData.menuAccessMap[this.menuAccessKey].accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        // TODO: Fix hlog usage - $log.info(this.menuAccessKey + ": " + this.userData.menuAccessMap[this.menuAccessKey].accessType);

        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }

        //If user open screen from supplier master then hide header and query fields
        if (this.router.url === "/app/suppliermaster/smsupplierrecovery") {
            this.isFromSupplierMaster = true;
            this.createParamsAndLoadData();
            // this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED', () => {
            //     self.createParamsAndLoadData();
            // });
            this.subscribeToEventQueueService(this.supplierMasterDomain, 'SUPPLIER_CHANGED', () => {
                this.createParamsAndLoadData();
            });
        } else {
            this.isFromSupplierMaster = false;
            var params = {
                "businessUnit": this.userData.businessUnit
            };
            this.supplierRecoveryService.getSupplierRecoveryDocumentTypeList(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data && data.length > 0 && data[0].message) {
                    this.router.navigate(['/error'], { queryParams: { "data": data[0].message } });
                }
                this.availableDocTypes.push("");
                for (var i = 0; i < data.length; i++) {
                    this.availableDocTypes.push(data[i]);
                }
            });
            //
            if ( !this.userCanEdit ) {
                this.createDefaultDataLoad();
            }
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
      }
  
    ngOnInit(): void {
        super.onInit();
    
    }
  
    ngAfterViewInit(): void{
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.gridDataComponent.getGridInstance());
        if (this.vari) {
            this.gridListConfig = this.getListGridConfigs(this);
        } else {
            let self = this;
            self.vari = self.angularDataService.returnLanguage();
            self.gridListConfig = self.getListGridConfigs(self);
           
        }
        this.setEditorConfigForComments(this.specRemarkTextContainer);
    }

    initAttachmentBar() {
        this.specificRemarksAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        super.setupAttachBars(this.specificRemarksAttachSettings);
    }

    activate() {
        this.firstLoad = true;
        this.createMapSource();
    }

    initializeGridData() {
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
        this.mapSourceGridData = (this.mapSource.store() as any)._array.slice();
    }

    updateGridRow() {
        let dataGrid = this.gridDataComponent.getGridInstance();
        dataGrid.selectRows(this.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.currentRecordIndex);
        });
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig['columns'] = this.supplierRecoveryService.getGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.gridSettings.selectedRowKeys = [];
                    e.component.state(self.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.currentSelectedRecord == null) {
                        self.currentSelectedRecord = self.mapSourceGridData[0];
                    }
                    self.currentRecordIndex = self.mapSourceGridData.indexOf(self.currentSelectedRecord);
                    if (self.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.mapSourceGridData = self.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.mapSourceGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.currentSelectedRecord = e.selectedRowsData[0];
                self.currentRecordIndex = self.mapSourceGridData.indexOf(e.selectedRowsData[0]);
                this.getItemSpecificRemarks(e.selectedRowsData[0].itemMtsn);
                this.specificRemarksAttachSettings.attachmentGrp = e.selectedRowsData[0].itemAttachmentGrp;
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.currentSelectedRecord = e.data;
                self.currentRecordIndex = self.mapSourceGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
   
        return gridConfig;
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        let dataGrid = this.gridDataComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.mapSourceGridData.indexOf(this.currentSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.mapSourceGridData.length > 0) {
                this.currentRecordIndex = 0;
                this.currentSelectedRecord = this.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    getItemSpecificRemarks(mtsn) {
        let params = this.getParamBase();
        params.mtsn = mtsn;
        this.lineRemarks = '';
        this.supplierRecoveryService.getSpecificRemarks(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.router.navigate(['/error'], { queryParams: { "data": data.message } });
                }
                this.lineRemarks = data.text;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.lineRemarks);
            });
    }

    applyFilters() {
        let params = this.getParamBase();
        if (this.supplier.length > 0) {
            params.supplierList = [ this.supplier ];
            this.angularDataService.addMRUEntry('supplierMRU', this.supplier);
        }
        if (this.canumber.length > 0) {
            params.caNumberList = [ this.canumber ];
            this.angularDataService.addMRUEntry('caNumberMRU', this.canumber);
        }
        if (this.refNumber.length > 0) {
            params.referenceDocumentList = [ this.refNumber ];
        }
        if (this.docTypes.length > 0) {
            params.docTypeList = [ this.docTypes ];
        }

        this.supplierRecoveryService.getSQMData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.router.navigate(['/error'], { queryParams: { "data": data.message } });
                } else {
                    this.sqmData = data.supplierRecovery;
                    this.originalGridData = data.supplierRecovery;
                    this.currentRecordIndex = -1;
                    this.currentSelectedRecord = null;
                    this.gridSettings = {};
                    this.activate();
                }
            });
    }

    createParamsAndLoadData() {
        let params = this.getParamBase();
        let haveSupplier = false;
        let bu = this.supplierMasterDomain.getSupplierBusinessUnit();
        // TODO: Fix hlog usage - $log.info("createParamsAndLoadData-bu: " + bu);
        if ( bu ) {
            params.businessUnit = bu;
        }
        let supplier = this.supplierMasterDomain.getCurrentSupplierNumber();
        // TODO: Fix hlog usage - $log.info("createParamsAndLoadData-supplier: " + supplier);
        let smRecord = this.supplierMasterDomain.getSmRecord();
        if ( supplier ) {
            params.supplierList = [ supplier ];
            haveSupplier = true;
        } else if (smRecord && smRecord.supplier) {
            params.supplierList = [ smRecord.supplier ];
            haveSupplier = true;
        }
        if ( haveSupplier ) {
            this.loadData(params);
        }
    }

    createDefaultDataLoad() {
        let userData = this.angularDataService.getUser().getUserData();
        if ( userData.suppliers ) {
            let params = this.getParamBase();
            params.supplierList = [...userData.suppliers];
            this.loadData(params);
        }
    }

    loadData(params) {
        this.supplierRecoveryService.getSQMData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (isNullOrEmpty(this.supplierMasterDomain.getCurrentSiteCode())) {
                    this.warningMessage =this.vari[0]["PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING"];
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.router.navigate(['/app/suppliermaster/smaddress']);
                    });
                }
                if (data.message) {
                    this.router.navigate(['/error'], { queryParams: { "data": data.message } });
                }
                this.sqmData = data.supplierRecovery;
                this.originalGridData = data.supplierRecovery;
                this.currentRecordIndex = -1;
                this.currentSelectedRecord = null;
                this.gridSettings = {};
                this.activate();
            });
    }

    clearFilters() {
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = "";
        //Not sure if we need to clear the grid on clearing filter
        //this.sqmData = [];
    }

    getParamBase() {
        let userData = this.angularDataService.getUser().getUserData();
        let paramBaseObject: paramBase = {};
        paramBaseObject.loginId = userData.loginId;
        paramBaseObject.businessUnit = userData.businessUnit;
        paramBaseObject.masterBusinessUnit = userData.masterBusinessUnit;
        paramBaseObject.supplierList = [];
        paramBaseObject.caNumberList = [];
        paramBaseObject.referenceDocumentList = [];
        paramBaseObject.docTypeList = [];
        paramBaseObject.menuAccessKey = this.menuAccessKey;
        return paramBaseObject;
    }

    prevRecord() {
        this.currentRecordIndex--;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    nextRecord() {
        this.currentRecordIndex++;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    firstRecord() {
        this.currentRecordIndex = 0;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    lastRecord() {
        this.currentRecordIndex = this.mapSourceGridData.length - 1;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
        this.updateGridRow();
    }

    allowPrev () {
        return this.mapSourceGridData && this.currentRecordIndex > 0;
    }

    allowNext () {
        return this.mapSourceGridData && this.currentRecordIndex < this.mapSourceGridData.length - 1;
    }

    drilldownEnteredBy(index) {
        let datagrid = this.gridDataComponent.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrillDown(data.enteredBy, this.vari[0].ENTERED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownProcessedBy(index) {
        let datagrid = this.gridDataComponent.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrillDown(data.processedBy, this.vari[0].PROCESSED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDownComponent
            .loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    setEditorConfigForComments(component: DxHtmlEditorComponent): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(component, editorConfig);
    }

    openCaNumberFindForm () {
        //angular.element( '#correctiveActionQuery' ).modal( 'show' );
        this.correctiveActionFindFormComponent.showFindForm("CA");
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row ) {
            this.canumber = row[0].canumber;
          //  angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        }
    }

    openSupplierFindForm () {
        //angular.element( '#supplierQuery' ).modal( 'show' );
        this.supplierFindFormComponent.showFindForm();
        //openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK ( selectedRow ) {
       // angular.element( '#supplierQuery' ).modal( 'hide' );
       if(selectedRow){
        this.supplier = selectedRow[0].supplierNumber;
       }
        
    }
}

export type paramBase = {
    mtsn?: any;
    loginId?: any,
    businessUnit?: any,
    masterBusinessUnit?: any,
    supplierList?: any[],
    caNumberList?: any[],
    referenceDocumentList?: any[],
    docTypeList?: any[]
    menuAccessKey?: string;
}
