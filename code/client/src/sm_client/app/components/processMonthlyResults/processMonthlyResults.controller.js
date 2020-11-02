// LINT_TAG FEB69818C926FA9A58F72A631BC8278E502CDB76D578EDE1862AEBE133606FA0
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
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
                        this.domain.poDeliveriesData = data.poDeliveries;
                        this.domain.receivingQualityData = data.riQualities;
                        this.domain.ncLineRecordsData = data.ncLineRecords;
                        this.domain.caTransactionsData = data.caTransactions;
                        this.domain.supplierQualitativeRecords = data.supplierQualitativeRecords;

                        let spRatingResult = this.getValuesUsingLodash(data, 'spRatingResult');
                        this.domain.riDelivery =  this.getValuesUsingLodash(spRatingResult, 'riDelivery');
                        this.domain.riQuality = this.getValuesUsingLodash(spRatingResult, 'riQuality');
                        this.domain.poDelivery = this.getValuesUsingLodash(spRatingResult, 'poDelivery');
                        this.domain.caRate = this.getValuesUsingLodash(spRatingResult, 'caRate');
                        this.domain.ncRate = this.getValuesUsingLodash(spRatingResult, 'ncRate');

                        this.domain.riDelivery.activeAbbr = lodash.get(spRatingResult, 'riDelivery.activity[0]', null);
                        this.domain.riQuality.activeAbbr = lodash.get(spRatingResult, 'riQuality.activity[0]', null);
                        this.domain.poDelivery.activeAbbr = lodash.get(spRatingResult, 'poDelivery.activity[0]', null);
                        //Ontime pieces are all delivered pieces not early or late.
                        let deliveryPieces = this.getValuesUsingLodash(spRatingResult, 'poDelivery.deliveryPieces');
                        this.setQtyOnTime(deliveryPieces);

                        let ncRate = this.getValuesUsingLodash(spRatingResult, 'ncRate');
                        this.domain.ncRate.activeAbbr = ncRate.activity ? (ncRate.activity == 'NC' ? 'A' : ncRate.activity[0]) : null;
                        // qicScore comes from Server
                        // for(var i=0; i < this.domain.supplierQualitativeRecords.length; i++ ){
                        // this.domain.supplierQualitativeRecords[i].qicScore = ((100 * this.domain.supplierQualitativeRecords[i].qicWeight) / this.domain.supplierQualitativeRecords[i].qicRank);
                        //                            this.domain.supplierQualitativeRecords[i].qicScore = ((this.domain.supplierQualitativeRecords[i].qicWeight * this.domain.supplierQualitativeRecords[i].qicRank)/100);
                        // }
                        this.domain.qualitativeRate = spRatingResult.qualitativeRate;
                        this.domain.settings = spRatingResult.spSettings;
                        this.domain.month1Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth1Matrix');
                        this.domain.month1Matrix.summary = spRatingResult.blendMonth1Summary;
                        this.domain.month3Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth3Matrix');
                        this.domain.month3Matrix.summary = spRatingResult.blendMonth3Summary;
                        this.domain.month6Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth6Matrix');
                        this.domain.month6Matrix.summary = spRatingResult.blendMonth6Summary;
                        this.domain.month12Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth12Matrix');
                        this.domain.month12Matrix.summary = spRatingResult.blendMonth12Summary;

                        if (params.supplier == "%") {
                            this.warningMessage = this.vari[0].CALC_MASS_SUPPLIER_PERFORM;
                            angular.element('#warnCalcMassSupplierPerform').modal('show');
                        }
                    }
                });
        }
    }

    setQtyOnTime(deliveryPieces) {
        if (this.isNullOrUndefined(this.domain.poDelivery.deliveryPieces)) {
            this.domain.poDelivery.deliveryPieces = {
                'qtyOnTime': null
            };
        } else {
            this.domain.poDelivery.deliveryPieces.qtyOnTime = deliveryPieces.qtyOrdered - (deliveryPieces.qtyEarly + deliveryPieces.qtyLate);
        }
    }

    getValuesUsingLodash(srouce, chain) {
        let response = lodash.get(srouce, chain, null);
        response = response ? response : {};
        return response;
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
