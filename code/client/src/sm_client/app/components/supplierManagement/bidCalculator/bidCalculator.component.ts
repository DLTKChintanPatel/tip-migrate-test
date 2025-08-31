'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController from "../../baseComponent.controller";
import { BidCalculatorDomain } from "./bidCalculator.domain";
import { BidCalculatorService } from "./bidCalculator.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { BidCalculatorReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/BidCalculatorReportRequest.model';
import { BidCalculatorDTO } from 'src/sm_client/app/common/dataservice/dto/BidCalculatorDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'bid-calculator',
    templateUrl: './bidCalculator.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        DxTextBoxModule,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        SupplierFindFormComponent
    ],})
export class BidCalculatorComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    bidCalculatorService: BidCalculatorService;
    currentSelectedKeyData: any;
    commodityCode: string;
    domain: BidCalculatorDomain;
    gridcanedit: boolean;
    gridConfig: TipGridConfig<any>;
    gridContainer: string;
    gridContainerGenericName: string;
    gridHelper: GridHelper;
    isBidCalcViewOnly: boolean;
    isSiteCodeFindFormActivate: boolean;
    partNumber: string;
    partNumberDescription: string;
    partNumberMRUValues: string[];
    query: string;
    siteCodeList: any[];
    supplierBidsAndData: BidCalculatorDTO[];
    supplierBidsGenericName: string;
    supplierList: any[];
    navigationService: NavigationService;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }

    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(
        bidCalculatorService: BidCalculatorService,
        bidCalculatorDomain: BidCalculatorDomain,
        tipSharedService: TipSharedService,
    ) {
        super('bidCalculator', tipSharedService.angularDataService, tipSharedService.navigationService, bidCalculatorDomain, tipSharedService);

        this.domain = bidCalculatorDomain;
        this.bidCalculatorService = bidCalculatorService;
        // Removed UI-Router reference - replaced with NavigationService
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.listGridConfig();

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
                this.vari = this.angularDataService.returnLanguage();
                this.gridConfig = this.listGridConfig();
            });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', ()=>{
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.listGridConfig();
        });
    }
    
    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.initializeVariables();
        this.applyMenuItemAccess();
        this.domain.onBusinessUnitUpdated(this.userData);
        
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
    }

    initializeVariables(){
        this.userData = this.bidCalculatorService.angularDataService.getUser().getUserData();
        this.vari = this.bidCalculatorService.angularDataService.returnLanguage();
        
        if (!this.vari){
            this.initLanguage();
        }

        this.siteCodeList = [];
        this.isBidCalcViewOnly = false;
        this.partNumber = "";
        this.partNumberDescription = "";
        this.commodityCode = "";
        this.supplierList = [];
        this.supplierBidsAndData = [];
        this.gridContainer = 'gridContainer';
        this.gridContainerGenericName = 'gridListGeneric';
        this.supplierBidsGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_BID_CALCULATOR_GENERIC_NAME;
        this.isSiteCodeFindFormActivate = false;
        this.gridcanedit = true;
        this.query = '';
        this.partNumberMRUValues = this.bidCalculatorService.angularDataService.getMRUList("partNumberMRU");
    }

    applyMenuItemAccess() {
        /**
         ** Based on menu item access set following flag
         ** For accessType == "E" default permissions will apply
         */
        if (this.userData.restrictSupplier || this.userData.menuAccessMap.SRfrmSRBidCalc3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isBidCalcViewOnly = true;
        this.gridcanedit = false;
    }

    clearGrid() {
        this.supplierBidsAndData = [];
    }

    getParamBase() {
        return {
            "loginId"               : this.userData.loginId,
            "businessUnit"          : this.userData.businessUnit,
            "partNumber"            : this.partNumber,
            "masterBusinessUnit"    : this.userData.masterBusinessUnit
        };
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        let gridColumns = this.bidCalculatorService.getGridColumns(this.vari[0], this);

        if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'F'){
            gridColumns = gridColumns.filter(obj => obj['dataField'] != 'siteCode');
        }

        gridConfig.columns = gridColumns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowAdding"   : this.gridcanedit,
            "allowDeleting" : this.gridcanedit,
            "allowUpdating" : this.gridcanedit,
        };

        gridConfig.onRowRemoving = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoving', e);
            e.component.refresh();
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.row && e.row.data && e.dataField == "bidPrice") {
                e.editorOptions.onValueChanged = (args: any)=>{
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.bidPrice = args.value;
                    //*calculate relative cost
                    e.row.data.relativeCost = Number((e.row.data.costFactor * args.value).toFixed(2));
                    /**
                     ** calculate adjusted cost
                     *      (vendor certification is evaluated by srSetup parameter - by vendor (V) or part (P) or both (B))
                     * if vendor is not cerified then adjustedCost is the same as relativeCost
                     * if vendor is cerified then
                     *      if credit for certification fixed dollar amount is setup in srSetup then adjusted cost is
                     *          adjustedCost = relativeCost - srSetup.certCreditAmount
                     *      if credit for certification percentage is setup in srSetup then adjusted cost is
                     *          adjustedCost = relativeCost - (relativeCost * srSetup.certCreditPercent / 100)
                     *      if both credit for certification and percentage are setup then apply both credits
                     */
                    e.row.data.adjustedCost = e.row.data.relativeCost;
                    let tmpCost = e.row.data.relativeCost;
                    if (e.row.data.certified) {
                        tmpCost = tmpCost - e.row.data.certCreditAmount;
                        tmpCost = tmpCost - (tmpCost * e.row.data.certCreditPercent / 100);
                        if (tmpCost > 0) {
                            e.row.data.adjustedCost = Number(tmpCost.toFixed(2));
                        }
                    }
                };
            }
            if (e.row && e.row.data && e.dataField == "siteCode") {
                e.editorOptions.onValueChanged = (args: any)=>{
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.siteCode = args.value;
                    let foundSite: boolean = false;
                    lodash.forEach(e.row.data.siteRatingList, (value)=>{
                        if ((value.siteCode === args.value) || (value.siteCode == '' && args.value == this.userData.businessUnitObj.defaultSiteCode)) {
                            e.row.data.costFactor = value['costFactor'];
                            e.row.data.rating = value.rating;
                            e.row.data.certified = value.certified;
                            foundSite = true;
                        }
                    });
                    if (!foundSite) {
                        e.row.data.costFactor = 0;
                        e.row.data.rating = "";
                        e.row.data.certified = undefined;
                    }
                };
            }
        };

        gridConfig.onRowInserting = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            e.data.supplierId = '';
            e.data.siteCode = '';
            e.data.costFactor = 0;
            e.data.relativeCost = 0;
            e.data.adjustedCost = 0;
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (e && e.data && e.data.businessUnit) {
                //* does nothing
            } else {
                e.data.businessUnit = this.userData.businessUnit;
                e.component.saveEditData();
                e.component.clearSelection();
            }
        };

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    loadSupplierList() {
        if (this.partNumber && this.partNumber.length > 1) {
            this.getSupplierInfo(this.supplierList);
        }
    }

    getSupplierInfo(suppliers) {
        let params = this.getParamBase();
        params['supplierList'] = suppliers; //! this property does not exist on BidCalculatorRequestDTO
        this.bidCalculatorService.getSupplierData(params).then(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.navigationService.goToState('error', { "data": data.message });
            }
            this.supplierBidsAndData = data['amTypes']; //! amTypes does not exist on BidCalculatorResponseDTO
            // TODO: Fix hlog usage - $log.info('RESULTS: ', this.supplierBidsAndData);
        });
    }

    findPart() {
        if (this.partNumber) {
            this.bidCalculatorService.getPartInfo(this.partNumber).then(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (!data.message) {
                    this.bidCalculatorService.angularDataService.addMRUEntry('partNumberMRU', this.partNumber);
                    this.partNumberDescription = data.partNumberDescription;
                    this.commodityCode = data.commodityCode;
                }
            });
        }
    }

    loadPartNumber() {
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedData: PartNumberFindFormEvent) {
        this.partNumber = selectedData[0].partNumber;
        this.partNumberDescription = selectedData[0].partDesc;
        this.commodityCode = selectedData[0].commRefNum;
        if (this.supplierList.length > 0) {
            this.loadSupplierList();
        }
    }

    openGridSiteCodeFindForm(index: number) {
        this.isSiteCodeFindFormActivate = true;
        this.openGridSupplierFindForm(index);
    }

    openGridSupplierFindForm(index: number) {
        let data = this.supplierBidsAndData[index];
        let params = {};

        this.currentSelectedKeyData = data;
        this.supplierFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });

    }

    supplierFindFormGridClickOK(row: SupplierFindFormEvent) {
        if (row && row[0].supplierNumber) {
            this.currentSelectedKeyData.supplierId = row[0].supplierNumber;
            let isActivateSupplierBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
            if (isActivateSupplierBySiteCode) {
                this.currentSelectedKeyData.siteCode = row[0].siteCode;
            }
            let params = this.getParamBase();
            params['supplierId'] = row[0].supplierNumber;
            this.bidCalculatorService.getSupplierData(params).then(data => {
                this.currentSelectedKeyData.siteRatingList = data.siteRating;
                this.currentSelectedKeyData.supplierName = data.supplierName;
                this.currentSelectedKeyData.ratingType = data.ratingType;
                this.currentSelectedKeyData.certCreditAmount = data.certCreditAmount;
                this.currentSelectedKeyData.certCreditPercent = data.certCreditPercent;

                if (isActivateSupplierBySiteCode) {
                    this.currentSelectedKeyData.siteCodeList = data.siteList;
                }
    
                let foundSite = false;
                let self = this;
                lodash.forEach(data.siteRating, (value)=>{
                    if ((isActivateSupplierBySiteCode && value.siteCode === row[0].siteCode) || (value.siteCode == '' && row[0].siteCode == self.userData.businessUnitObj.defaultSiteCode) || !isActivateSupplierBySiteCode) {
                        self.currentSelectedKeyData.costFactor = value['costFactor']; //! this field is not present in BidCalculatorRating
                        self.currentSelectedKeyData.rating = value.rating;
                        self.currentSelectedKeyData.certified = value.certified;
                        foundSite = true;
                    }
                });
                if (!foundSite) {
                    self.currentSelectedKeyData.costFactor = 0;
                    self.currentSelectedKeyData.rating = "";
                    self.currentSelectedKeyData.certified = undefined;
                }
            });
        }
    }

    downloadReport () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'printBidCalculator', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        let params: BidCalculatorReportRequestDTO = {};
        params.partNumber = this.partNumber;
        params.commodityCode = this.commodityCode;
        params.bidCalculatorList = this.supplierBidsAndData;
        return params;
    }

    reportDownloadDisabled() {
        let disable = false;
        if(this.supplierBidsAndData && this.supplierBidsAndData.length > 0 && !isNullOrEmpty(this.partNumber)){
            for ( let i = 0; i < this.supplierBidsAndData.length; i++ ) {
                if(isNullOrEmpty(this.supplierBidsAndData[i].supplierName) 
                || isNullOrEmpty(this.supplierBidsAndData[i].bidPrice)) {
                    disable = true;
                }
            }
        } else {
            disable = true;
        }
        return disable;
    }
}
