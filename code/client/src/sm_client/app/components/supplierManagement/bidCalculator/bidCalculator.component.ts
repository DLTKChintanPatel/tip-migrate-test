'use strict';
import { UIRouter } from "@uirouter/core";
import $log from 'hlog';
import BaseComponentController from "../../baseComponent.controller";
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { BidCalculatorDomain } from "./bidCalculator.domain";
import { BidCalculatorService } from "./bidCalculator.service";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import angular from "angular";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { SupplierFindFormComponent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";

@Component({
    selector: 'bid-calculator',
    templateUrl: './bidCalculator.html'
})
export class BidCalculatorComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    bidCalculatorService: BidCalculatorService;
    currentSelectedKeyData: any;
    commodityCode: string;
    domain: BidCalculatorDomain;
    gridcanedit: boolean;
    gridConfig: TipGridConfig<any>; // TODO:  change type
    gridContainer: string;
    gridContainerGenericName: string;
    gridHelper: GridHelper;
    isBidCalcViewOnly: boolean;
    isSiteCodeFindFormActivate: boolean;
    partNumber: string;
    partNumberDescription: string;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberMRUValues: any;
    query: string;
    siteCodeList: any[]; // TODO: change data type
    supplierBidsAndData: any[]; // TODO: change data type
    supplierBidsGenericName: any; // TODO: change data type
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierList: any[]; // TODO: change data type
    uiRouter: UIRouter;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;

    constructor(
        bidCalculatorService: BidCalculatorService,
        bidCalculatorDomain: BidCalculatorDomain,
        tipSharedService: TipSharedService,
    ) {
        super('bidCalculator', tipSharedService.dataService, tipSharedService.uiRouter, bidCalculatorDomain, tipSharedService);

        this.domain = bidCalculatorDomain;
        this.dataService = tipSharedService.dataService;
        this.bidCalculatorService = bidCalculatorService;
        this.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) this.initLanguage();

        this.siteCodeList = [];
        this.isBidCalcViewOnly = false;
        this.partNumber = "";
        this.partNumberDescription = "";
        this.commodityCode = "";
        this.supplierList = [];
        this.supplierBidsAndData = [];
        this.gridContainer = 'gridContainer';
        this.gridContainerGenericName = 'gridListGeneric';
        this.supplierBidsGenericName = this.enums.SUPPLIER_BID_CALCULATOR_GENERIC_NAME;
        this.isSiteCodeFindFormActivate = false;
        this.gridcanedit = true;
        this.query = '';
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.listGridConfig();
    }
    ngOnInit(): void {
        super.onInit();

        this.applyMenuItemAccess();
        if (this.vari) this.gridConfig = this.listGridConfig();
        else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
                this.vari = this.dataService.returnLanguage();
                this.gridConfig = this.listGridConfig();
            });
        }
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', ()=>{
            this.vari = this.dataService.returnLanguage();
            this.gridConfig = this.listGridConfig();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        let gridColumns = this.bidCalculatorService.getGridColumns(this.vari[0]);

        if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') gridColumns = gridColumns.filter(obj => obj['dataField'] != 'siteCode');

        gridConfig['columns'] = gridColumns;
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = { "mode": 'cell' };

        gridConfig['bindingOptions'] = { // TODO: vm may need to be removed
            "dataSource": 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit'
        };

        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
            e.component.refresh();
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data && e.dataField == "bidPrice") {
                e.editorOptions.onValueChanged = function (args: any) { // TODO: type checking
                    $log.info('onValueChanged', args);
                    e.row.data.bidPrice = args.value;
                    //calculate relative cost
                    e.row.data.relativeCost = (e.row.data.costFactor * args.value).toFixed(2);
                    /**
                     * calculate adjusted cost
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
                            e.row.data.adjustedCost = tmpCost.toFixed(2);
                        }
                    }
                };
            }
        };

        gridConfig.onRowInserting = (e) => {
            $log.info('onRowInserting', e);
            e.data.supplierId = '';
            e.data.siteCode = '';
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (e && e.data && e.data.businessUnit) {
                // doesn't do anything
            } else {
                e.data.businessUnit = this.userData.businessUnit;
                e.component.saveEditData();
                e.component.clearSelection();
            }
        };

        /**
         * removed this portion as the main functionality was commented out
         */
        // gridConfig.onSelectionChanged = (e) => {
        //     $log.info('onSelectionChanged', e);
        //     // if (e.selectedRowsData && e.selectedRowsData[0] && e.selectedRowsData[0].siteCodeList) {
        //     //     self.siteCodeList = e.selectedRowsData[0].siteCodeList;
        //     // } else {
        //     //     self.siteCodeList = [];
        //     // }
        // };

        gridConfig['onCellClick'] = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        };

        /**
         * removed this portion since it is just logging the event.
         * additionally, rowUpdating is not defined in GridConfig
         * did not feel necessary to define someting just for this
         */
        // gridConfig['rowUpdating'] = (e) => {
        //     $log.info('rowUpdating', e);
        // };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierBidsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierBidsGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    /**
     * TODO
     * two functions below can probably be removed
     */
    loadSupplierList() {
        $log.warn('loadSupplierList() has been called!');
        if (this.partNumber && this.partNumber.length > 1) {
            this.getSupplierInfo(this.supplierList);
        }
    }

    getSupplierInfo(suppliers) {
        let params = this.getParamBase();
        params['supplierList'] = suppliers;
        this.bidCalculatorService.getSupplierData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
                this.supplierBidsAndData = data['amTypes'];
                $log.info('RESULTS: ', this.supplierBidsAndData);
            });
    }

    findPart() {
        if (this.partNumber) {
            this.bidCalculatorService.getPartInfo(this.partNumber)
                .toPromise()
                .then(data => {
                    $log.info('Received: ', data);
                    if (!data.message) {
                        this.dataService.addMRUEntry('partNumberMRU', this.partNumber);
                        this.partNumberDescription = data.partNumberDescription;
                        this.commodityCode = data.commodityCode;
                    }
                }
            );
        }
    }

    loadPartNumber() {
        openPartNumberFindForm(this, false);
    }

    partNumberFindFormGridClickOK(selectedData: any) { // TODO: find datatype
        this.partNumber = selectedData[0].partNumber;
        this.partNumberDescription = selectedData[0].partDesc;
        this.commodityCode = selectedData[0].commRefNum;
        if (this.supplierList.length > 0) {
            this.loadSupplierList();
        }
    }

    applyMenuItemAccess() {
        /**
         * Based on menu item access set following flag
         * For accessType == "E" default permissions will apply
         */
        if (this.userData.restrictSupplier || this.userData.menuAccessMap.SRfrmSRBidCalc3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**
     * Set screen in view only mode
     */
    setScreenViewOnly() {
        this.isBidCalcViewOnly = true;
        this.gridcanedit = false;
    }

    clearGrid() {
        this.supplierBidsAndData = [];
    }

    getParamBase() {
        return {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "partNumber": this.partNumber,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
    }

    openGridSiteCodeFindForm(index: number) {
        this.isSiteCodeFindFormActivate = true;
        this.openGridSupplierFindForm(index);
    }

    openGridSupplierFindForm(index: number) {
        //this.findForm = null;
        let data = this.supplierBidsAndData[index];
        let params = {};

        this.currentSelectedKeyData = data;
        if (this.isSiteCodeFindFormActivate) {
            params = { "supplierId": data.supplierId };
        }
        openSupplierFindForm(this, params);
        //angular.element('#supplierQuery').modal('show');
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormGridClickOK(row: any) { // TODO: type check
        //let gridInst = getGridInstance(this.gridContainer);
        if (row && row.supplierNumber) {
            this.currentSelectedKeyData.supplierId = row.supplierNumber;
            let isActivateSupplierBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
            let isSiteCodeFindFormActivate = this.isSiteCodeFindFormActivate;
            if (isActivateSupplierBySiteCode && isSiteCodeFindFormActivate) {
                this.currentSelectedKeyData.siteCode = row.siteCode;
            }
            let params = this.getParamBase();
            params['supplierId'] = row.supplierNumber;
            this.bidCalculatorService.getSupplierData(params)
                .then(data => {
                    this.currentSelectedKeyData.siteRatingList = data.siteRating;
                    this.currentSelectedKeyData.supplierName = data.supplierName;
                    this.currentSelectedKeyData.ratingType = data.ratingType;
                    this.currentSelectedKeyData.certCreditAmount = data.certCreditAmount;
                    this.currentSelectedKeyData.certCreditPercent = data.certCreditPercent;
                    // if (data.siteList.length == 1) {
                    //     this.currentSelectedKeyData.siteCode = data.siteList[0].siteCode;
                    // }

                    if (isActivateSupplierBySiteCode && isSiteCodeFindFormActivate) {
                        this.currentSelectedKeyData.siteCodeList = data.siteList;
                    }
                    let foundSite = false;
                    let self = this;
                    angular.forEach(data.siteRating, function (value, key) {
                        if ((isActivateSupplierBySiteCode && isSiteCodeFindFormActivate && value.siteCode === row.siteCode) || (value.siteCode == '' && row.siteCode == self.userData.businessUnitObj.defaultSiteCode) || !isActivateSupplierBySiteCode) {
                            self.currentSelectedKeyData.costFactor = value['costFactor']; // this field is not present in BidCalculatorRating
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
            this.isSiteCodeFindFormActivate = false;
        }
    }
}
