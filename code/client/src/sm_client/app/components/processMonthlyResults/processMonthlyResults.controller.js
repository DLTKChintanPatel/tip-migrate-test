// LINT_TAG 33B71D35EB96C831470CCD3ABC7441DF71D10E691E79ED6C402924026A4CF24F
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openSupplierFindForm } from '../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../common/commodityFindForm/commodityFindForm.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';

class ProcessMonthlyResultsController extends ComponentController {
    constructor(name, dataService, processmonthlyresultsdomain, processmonthlyresultsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.domain = processmonthlyresultsdomain;
        this.dataService = dataService;
        this.processmonthlyresultsservice = processmonthlyresultsservice;
        //TODO : The ratingBySupplier, ratingByPartNumber, and ratingByCommodity fields
        //should be set based on a radio group selection.  IN the legacy product this
        //radio group comes up as a separate screen when the Process Monthly Results
        //menu item is selected.  I brought up the possibility to design of having
        //the radio group added to the header section of processMonthlyResults.
        //As of 8/24/2017, a decision has not been made.
        if (!this.domain.resultType) {
            this.domain.resultType = 'bySupplier';
            this.domain.currentResultType = 'bySupplier';
        }
        this.warningMessage = "";

        this.ratingBySupplier = true;
        this.ratingByPartNumber = false;
        this.ratingByCommodity = false;
        this.supplier = "";
        this.supplierDescription = "";
        this.siteCode = "";
        this.partNumber = "";
        this.commodityCode = "";
        this.printGroup = "";
        var currDate = new Date();
        this.ratingMonth = (currDate.getMonth() == 0) ? 12 : currDate.getMonth();
        this.ratingYear = (currDate.getMonth() == 0) ? currDate.getFullYear() - 1 : currDate.getFullYear();
        this.fromDate = null;
        this.toDate = null;
        this.fromDateFormat = "";
        this.toDateFormat = "";
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        let self = this;

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.userData = this.dataService.getUser().getUserData();
        if (this.userData.restrictSupplier && name === 'processmonthlyresults') {
            this.supplier = this.userData.restrictSupplier;
            this.findSupplier();
        }
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("processMonthly tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.setToFromDates();

        super.activate();
    }

    selectResultType () {
        this.scope.$broadcast('UPDATE_GRID');
    }

    dateChange() {
        //TODO do some future data validation
        //if (this.validateRequestData()) {
        this.setToFromDates();
        // }
    }
    setToFromDates() {
        this.fromDate = new Date(this.ratingYear, this.ratingMonth, 1);
        this.toDate = new Date((new Date(this.ratingYear, this.ratingMonth, 1)) - 1);
        this.fromDateFormat = this.ratingMonth + '/01/' + this.ratingYear;
        this.toDateFormat = this.ratingMonth + '/' + this.toDate.getDate() + '/' + this.ratingYear;
    }
    findSupplier() {
        //TODO will need the 'then' clause when service it created.
        this.supplierDescription = this.processmonthlyresultsservice.getSupplierDescription(this.supplier)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message == 'Invalid Supplier') {
                    this.supplierDescription = data.message;
                } else {
                    this.supplierDescription = data.supplierName;
                }
            });
    }

    clickCalculate(paramasFromRatingHistoryTab) {
        if (this.validateRequestData(paramasFromRatingHistoryTab)) {
            this.fromDate = this.ratingMonth.toString() + "/1/" + this.ratingYear.toString();
            let tmpMonth = this.ratingMonth + 1;
            let tmpYear = this.ratingYear + 1;
            this.toDate = tmpMonth.toString() + "/1/" + tmpYear.toString();
            let userData = this.dataService.getUser().getUserData();
            let params = {};
            if (paramasFromRatingHistoryTab) {
                params = paramasFromRatingHistoryTab;
                params.processType = "UI";
                params.debugMode = false;
            } else {
                params = {
                    "businessUnit":          userData.businessUnit,
                    "ratingBySupplier":      this.domain.resultType == "bySupplier",
                    "ratingByPartNumber":    this.domain.resultType == "byPartNumber",
                    "ratingByCommodityCode": this.domain.resultType == "byCommodityCode",
                    "supplier":              this.supplier,
                    "siteCode":              this.siteCode,
                    "partNumber":            this.partNumber,
                    "commodityCode":         this.commodityCode,
                    "printGroup":            this.printGroup,
                    "ratingMonth":           this.ratingMonth,
                    "ratingYear":            this.ratingYear,
                    "fromDate":              this.fromDate,
                    "toDate":                this.toDate,
                    "processType":           "UI",
                    "debugMode":             false//boolean
                };
            }

            this.dataService.getProcessMonthlyResultsData(params)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    let message = data.message;
                    this.domain.currentResultType = this.domain.resultType;

                    if (message && message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.receivingDeliveryGridData = data.riDeliveries;
                        this.domain.riDelivery = data.spRatingResult.riDelivery;
                        this.domain.riDelivery.activeAbbr = data.spRatingResult.riDelivery.activity[0];
                        this.domain.receivingQualityData = data.riQualities;
                        this.domain.riQuality = data.spRatingResult.riQuality;
                        this.domain.riQuality.activeAbbr = data.spRatingResult.riQuality.activity[0];
                        this.domain.poDeliveriesData = data.poDeliveries;
                        this.domain.poDelivery = data.spRatingResult.poDelivery;
                        this.domain.poDelivery.activeAbbr = data.spRatingResult.poDelivery.activity[0];
                        //Ontime pieces are all delivered pieces not early or late.
                        this.domain.poDelivery.deliveryPieces.qtyOnTime = data.spRatingResult.poDelivery.deliveryPieces.qtyOrdered -
                                        (data.spRatingResult.poDelivery.deliveryPieces.qtyEarly + data.spRatingResult.poDelivery.deliveryPieces.qtyLate);
                        this.domain.caTransactionsData = data.caTransactions;
                        this.domain.caRate = data.spRatingResult.caRate;
                        this.domain.ncLineRecordsData = data.ncLineRecords;
                        this.domain.ncRate = data.spRatingResult.ncRate;
                        this.domain.ncRate.activeAbbr = data.spRatingResult.ncRate.activity == 'NC' ? 'A' : data.spRatingResult.ncRate.activity[0];
                        this.domain.supplierQualitativeRecords = data.supplierQualitativeRecords;
                        // qicScore comes from Server
                        // for(var i=0; i < this.domain.supplierQualitativeRecords.length; i++ ){
                        // this.domain.supplierQualitativeRecords[i].qicScore = ((100 * this.domain.supplierQualitativeRecords[i].qicWeight) / this.domain.supplierQualitativeRecords[i].qicRank);
                        //                            this.domain.supplierQualitativeRecords[i].qicScore = ((this.domain.supplierQualitativeRecords[i].qicWeight * this.domain.supplierQualitativeRecords[i].qicRank)/100);
                        // }
                        this.domain.qualitativeRate = data.spRatingResult.qualitativeRate;
                        this.domain.settings = data.spRatingResult.spSettings;

                        this.domain.month1Matrix = data.spRatingResult.blendMonth1Matrix;
                        this.domain.month1Matrix.summary = data.spRatingResult.blendMonth1Summary;
                        this.domain.month3Matrix = data.spRatingResult.blendMonth3Matrix;
                        this.domain.month3Matrix.summary = data.spRatingResult.blendMonth3Summary;
                        this.domain.month6Matrix = data.spRatingResult.blendMonth6Matrix;
                        this.domain.month6Matrix.summary = data.spRatingResult.blendMonth6Summary;
                        this.domain.month12Matrix = data.spRatingResult.blendMonth12Matrix;
                        this.domain.month12Matrix.summary = data.spRatingResult.blendMonth12Summary;

                        if (params.supplier == "%") {
                            this.warningMessage = this.vari[0].CALC_MASS_SUPPLIER_PERFORM;
                            angular.element('#warnCalcMassSupplierPerform').modal('show');
                        }
                    }
                });
        }
    }

    validateRequestData(fromRatingHistory) {
        let isValid = true;
        if (fromRatingHistory) {
            return isValid;
        }
        if (!this.yearValidation()) {
            isValid = isValid ? false : isValid;
            angular.element('#warningMess').modal('show');
        } else {
            if (!this.monthValidation()) {
                isValid = isValid ? false : isValid;
                angular.element('#warningMess').modal('show');
            }
        }
        if (isValid && this.ratingBySupplier) {
            if (!this.ratingBySupplierValidation()) {
                isValid = isValid ? false : isValid;
                angular.element('#warningMess').modal('show');
            }
        }
        if (isValid && this.ratingByPartNumber) {
            if (!this.ratingByPartNumberValidation()) {
                isValid = isValid ? false : isValid;
                angular.element('#warningMess').modal('show');
            }
        }
        if (isValid && this.ratingByCommodity) {
            if (!this.ratingByCommodityValidation()) {
                isValid = isValid ? false : isValid;
                angular.element('#warningMess').modal('show');
            }
        }

        return isValid;
    }

    yearValidation() {
        let isValid = true;
        if (this.ratingYear == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid year.";
        } else {
            if (this.ratingYear.toString().length < 4) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "Please enter a 4 digit year.";
            } else {
                var currDate = new Date();
                if (this.ratingYear > currDate.getFullYear()) {
                    isValid = isValid ? false : isValid;
                    this.warningMessage = "The year cannot be greater than the current year.";
                }
            }
        }
        return isValid;
    }

    monthValidation() {
        let isValid = true;
        if (this.ratingMonth == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid month.";
        } else {
            var currDate = new Date();
            if (this.ratingYear == currDate.getFullYear() && this.ratingMonth > (currDate.getMonth() + 1)) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "The month and year combination cannot be greater than the current month and year.";
            }
        }

        return isValid;
    }

    ratingBySupplierValidation() {
        let isValid = true;
        if (!this.supplier.length > 0 && !this.printGroup.length > 0) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier or Print Group.";
        }

        return isValid;
    }

    ratingByPartNumberValidation() {
        let isValid = true;
        if (!this.supplier.length > 0 && !this.printGroup.length > 0 && !this.partNumber.length > 0) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier, Print Group, or Part Number.";
        }

        return isValid;
    }

    ratingByCommodityValidation() {
        let isValid = true;
        if (!this.supplier.length > 0 && !this.printGroup.length > 0 && !this.commodityCode.length > 0) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier, Print Group, or Commodity Code.";
        }

        return isValid;
    }

    navigateToReceivingDelivery(params) {
        this.$state.go('app.processmonthlyresults.receivingdelivery', params);
    }

    openAmSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        this.supplier = supplierRowData.supplierNumber;
        this.findSupplier();
    }

    validateSupplierAndGetSiteCodes() {
        $log.info("validateSupplierAndGetSiteCodes");
    }

    applyMenuItemAccess(childScope) {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.SRfrmCalcRating3) {
            this.warningMessage = "Not authorized";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmCalcRating3.accessType == "V") {
            childScope.isRecordViewOnly = true;
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.partNumber = rowData[0].partNumber;
        }
    }

    openCommodityCodeFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow[0].commRefNum) {
            this.commodityCode = selectedRow[0].commRefNum;
        }
    }
}

export default ProcessMonthlyResultsController;
