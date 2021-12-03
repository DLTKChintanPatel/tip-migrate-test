// LINT_TAG 4945A94872934207533D78359BDEAC381D9596B44C3610A97AF5C25623267E1B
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
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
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
                if (this.partNumber) {
                    this.dataService.addMRUEntry('partNumberMRU', this.partNumber);
                }
                if (this.supplier) {
                    this.dataService.addMRUEntry('supplierMRU', this.supplier);
                }
                if (this.commodityCode) {
                    this.dataService.addMRUEntry('commodityCodeMRU', this.commodityCode);
                }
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

    showRatingCalculation(fieldName, result) {
        this.domain.formulaMessage = "* " + this.getVariMessage(fieldName) + "\n\n";

        let formulaStrings = {
            "formula":     "Formula: ",
            "value":       "Values: ",
            "calculation": "Calculation: "
        };

        if (fieldName == "NC_RATING") {
            this.prepareForumalaStringsForNc(formulaStrings);
        } else {
            this.prepareForumalaStringsForNonNc(fieldName, formulaStrings);
        }

        this.domain.formulaMessage += formulaStrings.formula;

        if (fieldName != "QUALITATIVE_RATING") {
            this.domain.formulaMessage += "\n\n" + formulaStrings.value.slice(0, -2) + "\n\n"
            + formulaStrings.calculation;
        }

        this.domain.formulaMessage += "\n\n" + "* Result: " + (result ? result : "0");
        angular.element('#formulaModal').modal('show');
    }

    prepareForumalaStringsForNc(formulaStrings) {
        this.domain.formulaMessage += this.getVariMessage("QUAL_USES_DATE_REC") + " = "
            + (this.domain.settings.qualUsesDateRec ? this.domain.settings.qualUsesDateRec : "F") + "\n\n";
        let ncIfConditionLabel = this.getLabelsForRatingCalculation("NC_RATING_1");
        let ncElseConditionLabel = this.getLabelsForRatingCalculation("NC_RATING_2");
        let labels = (this.domain.settings.qualUsesDateRec && this.domain.settings.qualUsesDateRec == "T")
            ? ncIfConditionLabel : ncElseConditionLabel;
        let values = this.getValuesForRatingCalculation("NC_RATING");
        let formula = this.getFormulaForValueCalculation("NC_RATING");
        formulaStrings.formula += "\n if " + this.getVariMessage("BASE_QUALITY_RATINGS_ON_RECEIVED_DATE")
            + " = T \n \t" + formula + "\n";
        let ncElseConditionFormulaString = "Else \n \t" + formula;
        formulaStrings.calculation += formula;

        for (let i = 1; i <= labels.length; i++) {
            formulaStrings.formula = formulaStrings.formula.replaceAll("%" + i + "%", ncIfConditionLabel[i - 1]);
            ncElseConditionFormulaString = ncElseConditionFormulaString.replaceAll("%" + i + "%", ncElseConditionLabel[i - 1]);
            formulaStrings.value += labels[i - 1] + " = " + (values[i - 1] ? values[i - 1] : "0.00") + ", ";
            formulaStrings.calculation = formulaStrings.calculation.replaceAll("%" + i + "%", values[i - 1] ? values[i - 1] : "0.00");
        }
        formulaStrings.formula += ncElseConditionFormulaString;
    }

    prepareForumalaStringsForNonNc(fieldName, formulaStrings) {
        this.domain.formulaMessage += this.getVariMessage("QUAL_USES_DATE_REC") + " = "
            + (this.domain.settings.qualUsesDateRec ? this.domain.settings.qualUsesDateRec : "F") + "\n\n";
        let labels = this.getLabelsForRatingCalculation(fieldName);
        let values = this.getValuesForRatingCalculation(fieldName);
        let formula = this.getFormulaForValueCalculation(fieldName);
        formulaStrings.formula += formula;
        formulaStrings.calculation += formula;

        for (let i = 1; i <= labels.length; i++) {
            formulaStrings.formula = formulaStrings.formula.replaceAll("%" + i + "%", labels[i - 1]);
            formulaStrings.value += labels[i - 1] + " = " + (values[i - 1] ? values[i - 1] : "0.00") + ", ";
            formulaStrings.calculation = formulaStrings.calculation.replaceAll("%" + i + "%", values[i - 1] ? values[i - 1] : "0.00");
        }
    }

    getLabelsForRatingCalculation(fieldName) {
        switch (fieldName) {
            case "DELIVERY_PIECES_%_ONTIME":
            case "DELIVERY_LOTS_%_ONTIME":
                return [ "QtyTotal", "QtyEarly", "QtyLate" ];
            case "DELIVERY_PIECES_%_EARLY":
            case "DELIVERY_LOTS_%_EARLY":
                return [ "QtyEarly", "QtyTotal" ];
            case "DELIVERY_PIECES_%_LATE":
            case "DELIVERY_LOTS_%_LATE":
                return [ "QtyLate", "QtyTotal" ];
            case "RI_DELIVERY_RATING":
            case "RI_QUALITY_RATING":
                return [ "PctPcs", "WtPcs", "PctLot", "WtLots" ];
            case "QUALITY_PIECES_%_ACCEPTED":
            case "QUALITY_LOTS_%_ACCEPTED":
                return [ "Accepted", "Rejected" ];
            case "PO_DELIVERY_PIECES_%_ONTIME":
                return [ "OnTimePieces", "OrderedPieces" ];
            case "PO_DELIVERY_PIECES_%_OUTSTANDING":
                return [ "OutstandingPieces", "OrderedPieces" ];
            case "PO_DELIVERY_PIECES_%_EARLY":
                return [ "EarlyPieces", "OrderedPieces" ];
            case "PO_DELIVERY_PIECES_%_LATE":
                return [ "LatePieces", "OrderedPieces" ];
            case "PO_LINE_RATING":
                return [ "OrderedPieces", "EarlyPieces", "LatePieces" ];
            case "CA_PENALTY":
                return [ "TotalQty", "pmCA", "LateAction", "pmLA", "taskPlanLateAction", "LateResponse", "pmLR" ];
            case "CA_RATING":
                return [ "MonthsFound", "Penalty" ];
            case "NC_RATING_1":
                return [ "DeliveryPcs", "NcPcsEval", "WtPcs", "DeliveryLots", "NcLotsEval", "WtLots" ];
            case "NC_RATING_2":
                return [ "QualityPcs", "NcPcsEval", "WtPcs", "QualityLots", "NcLotsEval", "WtLots" ];
            case "QUALITATIVE_RATING":
            default:
                return [];
        }
    }

    getValuesForRatingCalculation(fieldName) {
        switch (fieldName) {
            case "DELIVERY_PIECES_%_ONTIME":
                return this.domain.riDelivery.deliveryPieces ?
                    [ this.domain.riDelivery.deliveryPieces.qtyTotal,
                        this.domain.riDelivery.deliveryPieces.qtyEarly,
                        this.domain.riDelivery.deliveryPieces.qtyLate ] :
                    [ "0.00", "0.00", "0.00" ];
            case "DELIVERY_LOTS_%_ONTIME":
                return this.domain.riDelivery.deliveryLots ?
                    [ this.domain.riDelivery.deliveryLots.qtyTotal,
                        this.domain.riDelivery.deliveryLots.qtyEarly,
                        this.domain.riDelivery.deliveryLots.qtyLate ] :
                    [ "0.00", "0.00", "0.00" ];
            case "DELIVERY_PIECES_%_EARLY":
                return this.domain.riDelivery.deliveryPieces ?
                    [ this.domain.riDelivery.deliveryPieces.qtyEarly,
                        this.domain.riDelivery.deliveryPieces.qtyTotal ] :
                    [ "0.00", "0.00" ];
            case "DELIVERY_LOTS_%_EARLY":
                return this.domain.riDelivery.deliveryLots ?
                    [ this.domain.riDelivery.deliveryLots.qtyEarly,
                        this.domain.riDelivery.deliveryLots.qtyTotal ] :
                    [ "0.00", "0.00" ];
            case "DELIVERY_PIECES_%_LATE":
                return this.domain.riDelivery.deliveryPieces ?
                    [ this.domain.riDelivery.deliveryPieces.qtyLate,
                        this.domain.riDelivery.deliveryPieces.qtyTotal ] :
                    [ "0.00", "0.00" ];
            case "DELIVERY_LOTS_%_LATE":
                return this.domain.riDelivery.deliveryLots ?
                    [ this.domain.riDelivery.deliveryLots.qtyLate,
                        this.domain.riDelivery.deliveryLots.qtyTotal ] :
                    [ "0.00", "0.00" ];
            case "RI_DELIVERY_RATING":
                return (this.domain.riDelivery.deliveryLots && this.domain.riDelivery.deliveryPieces) ?
                    [ this.domain.riDelivery.deliveryPieces.resultOnTime,
                        this.domain.riDelivery.weightPieces,
                        this.domain.riDelivery.deliveryLots.resultOnTime,
                        this.domain.riDelivery.weightLots ] :
                    [ "0.00", "0.00", "0.00", "0.00" ];
            case "QUALITY_PIECES_%_ACCEPTED":
                return this.domain.riQuality.qualityPieces ?
                    [ this.domain.riQuality.qualityPieces.qtyAccepted,
                        this.domain.riQuality.qualityPieces.qtyRejected ] :
                    [ "0.00", "0.00" ];
            case "QUALITY_LOTS_%_ACCEPTED":
                return this.domain.riQuality.qualityLots ?
                    [ this.domain.riQuality.qualityLots.qtyAccepted,
                        this.domain.riQuality.qualityLots.qtyRejected ] :
                    [ "0.00", "0.00" ];
            case "RI_QUALITY_RATING":
                return (this.domain.riQuality.qualityLots && this.domain.riQuality.qualityPieces) ?
                    [ this.domain.riQuality.qualityPieces.result,
                        this.domain.riQuality.weightPieces,
                        this.domain.riQuality.qualityLots.result,
                        this.domain.riQuality.weightLots ] :
                    [ "0.00", "0.00", "0.00", "0.00" ];
            case "PO_DELIVERY_PIECES_%_ONTIME":
                return this.domain.poDelivery.deliveryPieces ?
                    [ this.domain.poDelivery.deliveryPieces.qtyOnTime,
                        this.domain.poDelivery.deliveryPieces.qtyOrdered ] :
                    [ "0.00", "0.00" ];
            case "PO_DELIVERY_PIECES_%_OUTSTANDING":
                return this.domain.poDelivery.deliveryPieces ?
                    [ this.domain.poDelivery.deliveryPieces.qtyOutstanding,
                        this.domain.poDelivery.deliveryPieces.qtyOrdered ] :
                    [ "0.00", "0.00" ];
            case "PO_DELIVERY_PIECES_%_EARLY":
                return this.domain.poDelivery.deliveryPieces ?
                    [ this.domain.poDelivery.deliveryPieces.qtyEarly,
                        this.domain.poDelivery.deliveryPieces.qtyOrdered ] :
                    [ "0.00", "0.00" ];
            case "PO_DELIVERY_PIECES_%_LATE":
                return this.domain.poDelivery.deliveryPieces ?
                    [ this.domain.poDelivery.deliveryPieces.qtyLate,
                        this.domain.poDelivery.deliveryPieces.qtyOrdered ] :
                    [ "0.00", "0.00" ];
            case "PO_LINE_RATING":
                return this.domain.poDelivery.deliveryPieces ?
                    [ this.domain.poDelivery.deliveryPieces.qtyOrdered,
                        this.domain.poDelivery.deliveryPieces.qtyEarly,
                        this.domain.poDelivery.deliveryPieces.qtyLate ] :
                    [ "0.00", "0.00", "0.00" ];
            case "CA_PENALTY":
                return this.domain.caRate.demerit ?
                    [ this.domain.caRate.demerit.qtyTotal,
                        this.domain.caRate.demerit.pointModCA,
                        this.domain.caRate.demerit.lateAction,
                        this.domain.caRate.demerit.pointModLateAction,
                        this.domain.caRate.demerit.taskPlanLateAction,
                        this.domain.caRate.demerit.lateResponse,
                        this.domain.caRate.demerit.pointModLateResponse ] :
                    [ "0.00", "0.00", "0.00", "0.00", "0.00", "0.00", "0.00" ];
            case "CA_RATING":
                return this.domain.caRate.demerit ?
                    [ this.domain.caRate.monthsFound,
                        this.domain.caRate.demerit.result ] :
                    [ "0.00", "0.00" ];
            case "NC_RATING":
                return [ this.domain.ncRate.totalPieces,
                    this.domain.ncRate.ncPcsEval,
                    this.domain.ncRate.wtPcs,
                    this.domain.ncRate.totalLots,
                    this.domain.ncRate.ncLotsEval,
                    this.domain.ncRate.wtlots ];
            case "QUALITATIVE_RATING":
                return [];
            default:
                return [];
        }
    }

    getFormulaForValueCalculation(fieldName) {
        switch (fieldName) {
            case "DELIVERY_PIECES_%_ONTIME":
            case "DELIVERY_LOTS_%_ONTIME":
            case "PO_LINE_RATING":
                return "((%1% - (%2% + %3%)) / %1%) * 100";
            case "DELIVERY_PIECES_%_EARLY":
            case "DELIVERY_LOTS_%_EARLY":
            case "DELIVERY_PIECES_%_LATE":
            case "DELIVERY_LOTS_%_LATE":
            case "PO_DELIVERY_PIECES_%_ONTIME":
            case "PO_DELIVERY_PIECES_%_OUTSTANDING":
            case "PO_DELIVERY_PIECES_%_EARLY":
            case "PO_DELIVERY_PIECES_%_LATE":
                return "(%1% / %2%) * 100";
            case "RI_DELIVERY_RATING":
            case "RI_QUALITY_RATING":
                return "((%1% * %2%) + (%3% * %4%)) / 100";
            case "QUALITY_PIECES_%_ACCEPTED":
            case "QUALITY_LOTS_%_ACCEPTED":
                return "(%1% / (%1% + %2%)) * 100";
            case "CA_PENALTY":
                return "(%1% * %2%) + (%3% * %4%) + (%5% * %4%) + (%6% * %7%)";
            case "CA_RATING":
                return "((100 * %1%) - %2%) / %1%";
            case "NC_RATING":
                return "((%1% - %2%) / %1%) * %3% + ((%4% - %5%) / %4%) * %6%";
            case "QUALITATIVE_RATING":
                return "\nQIC Score = (QIC Weight * QIC Rank)\n" +
                    "Qualitative rating = Σ(QIC Score) for all QIC code associated with the Supplier";
            default:
                return "";
        }
    }
}

export default ProcessMonthlyResultsController;
