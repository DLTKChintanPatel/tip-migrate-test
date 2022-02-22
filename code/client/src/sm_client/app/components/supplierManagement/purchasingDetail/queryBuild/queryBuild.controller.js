// LINT_TAG BD55BA941BA67ADD64ABDEDF17451C6F4BF430A901228A14F4F9BD36995CC8CF
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartFamilyFindForm } from '../../../common/partFamilyFindForm/partFamilyFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';

class QueryBuildController extends PurchasingDetailController {
    constructor(queryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(queryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.queryBuildService = queryBuildService;
        this.vari = this.dataService.returnLanguage();
        this.siteCodeArray = [];
        this.purchaseData = this.queryBuildService.purchaseData;

        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        let self = this;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(self);

        if (this.vari) {
            this.setLanguageAfterInit();
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.setLanguageAfterInit();
            });
        }

        this.queryBuildService.shipFirst = false;
        this.queryBuildService.shipPrev = false;
        this.queryBuildService.shipNext = false;
        this.queryBuildService.shipLast = false;

        // if ( !this.queryBuildService.userCanEdit ) {
        //     if ( this.userData.suppliers ) {
        //         this.queryBuildService.getDefaultPurchaseData(this.userData);
        //     }
        // }
        this.supplierChanged();

        if (!this.$state.previousState.name.includes("app.suppliermanagement.purchasingdetail")) {
            this.pdService.routeCodeList = [];
            this.pdService.clauseList = [];
        }

        if (this.pdService.routeCodeList == null || this.pdService.routeCodeList.length < 1) {
            this.pdService.getRouteCodeList({ "businessUnit": this.userData.businessUnit });
        }

        if (this.pdService.clauseList == null || this.pdService.clauseList.length < 1) {
            this.pdService.getPurchaseLineClauseList();
        }
    }

    setLanguageAfterInit() {
        this.poLineStatus = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].OPEN,
            "C": this.vari[0].CLOSE,
            "V": this.vari[0].VD
        };
        this.purchaseType = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
        this.transactionStatusMap = {
            "":  this.vari[0].BLANK,
            "R": this.vari[0].REPROCESS,
            "C": this.vari[0].CLOSED
        };
    }

    getQueryData() {
        if (this.purchaseData.partNumSearch) {
            this.dataService.addMRUEntry('partNumberMRU', this.purchaseData.partNumSearch);
        }
        if (this.purchaseData.supplierSearch) {
            this.dataService.addMRUEntry('supplierMRU', this.purchaseData.supplierSearch);
        }
        if (this.purchaseData.commodityCode) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.purchaseData.commodityCode);
        }
        this.queryBuildService.opLineIndex = -1;
        this.queryBuildService.origPoLine = null;
        this.queryBuildService.firstLoad = true;
        this.queryBuildService.getPurchaseData();
    }

    clearFields() {
        for (let field in this.purchaseData) {
            this.purchaseData[field] = undefined;
        }
        this.queryBuildService.resetPurchaseDataFilters();
        this.purchaseData = this.queryBuildService.purchaseData;
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }

    supplierChanged() {
        if (this.purchaseData && this.purchaseData.supplierSearch) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.purchaseData.supplierSearch
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeArray = data.data.siteCodeList ? data.data.siteCodeList : [];
                this.siteCodeArray.sort();
            });
        }
    }

    validateSupplierAndGetSiteCodes () {
        // DO NOTHING HERE
    }

    openPartNumberFindForm () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.purchaseData.partNumSearch = rowData[0].partNumber;
            this.purchaseData.partCriticalityCode = rowData[0].partCriticalityCode || '';
        }
    }

    openSupplierFindForm() {
        if (!this.domain.isFieldsReadOnly) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData && supplierRowData.supplierNumber) {
            this.purchaseData.supplierSearch = supplierRowData.supplierNumber;
            this.supplierChanged();
        }
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this, false);
    }

    commodityFindFormGridClickOK(selectedRows) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].commRefNum) {
            this.purchaseData.commodityCode = selectedRows[0].commRefNum;
        }
    }

    openPartFamilyFindForm() {
        angular.element('#partFamilyQuery').modal('show');
        openPartFamilyFindForm(this);
    }
    partFamilyFindFormGridClickOK(data) {
        angular.element('#partFamilyQuery').modal('hide');
        if (data && data.length > 0 && data[0] && data[0].partFamily) {
            this.purchaseData.partFamily = data[0].partFamily;
        }
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].partGroup) {
            this.purchaseData.partGroup = selectedRow[0].partGroup;
        }
    }

    openPartCriticalityFindForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData.partCriticalityCode) {
            this.purchaseData.partCriticalityCode = rowData.partCriticalityCode;
        }
    }
}

export default QueryBuildController;
0;