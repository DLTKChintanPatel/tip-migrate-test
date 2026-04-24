import { Router } from '@angular/router';
import { signal } from '@angular/core';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {ProcessMonthlyResultsDomain} from "./processMonthlyResults.domain";
import * as lodash from 'lodash';
import {map} from "rxjs/operators";
import {SupplierPerformanceRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierPerformanceRequestDTO.model";
import {SpRatingResult} from "src/sm_client/app/common/dataservice/domain/spRatingResult.model";
import {SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE} from "src/sm_client/app/components/common/enums-angular";
import {SpNcRate} from "src/sm_client/app/common/dataservice/domain/spNcRate.model";
import {isNullOrUndefined} from "src/sm_client/app/utils/objectUtils";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { SpSettings } from "src/sm_client/app/common/dataservice/domain/spSettings.model";

export class ProcessMonthlyResultsCommonController extends BaseComponentController {
    domain: ProcessMonthlyResultsDomain;
    refreshDataSource = signal<number>(0);

    fromDateFormat: string;
    toDateFormat: string;
    printGroup: string;
    siteCode: string;
    ratingBySupplier: boolean;
    ratingByPartNumber: boolean;
    ratingByCommodity: boolean;
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    commodityCodeMRUValues: string[];

    constructor(name: string, processMonthlyResultsDomain: ProcessMonthlyResultsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, processMonthlyResultsDomain, tipSharedService, router);
        this.domain = processMonthlyResultsDomain;
        this.setAccess();

        this.warningMessage = "";

        this.ratingBySupplier = true;
        this.ratingByPartNumber = false;
        this.ratingByCommodity = false;
        this.siteCode = "";
        this.printGroup = "";
        this.domain.fromDateData = null;
        this.domain.toDateData = null;
        this.fromDateFormat = "";
        this.toDateFormat = "";
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");

        if (this.userData.restrictSupplier && name === 'processmonthlyresults') {
            this.domain.supplier = this.userData.restrictSupplier;
            this.findSupplier(this.domain.supplier);
        }
    }

    navToTab(tabName: string) : void {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.navigate([tab.url]);
        }
    }

    setAccess() : void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    dateChange() : void {
        this.setToFromDates();
    }

    setToFromDates() {
        this.domain.fromDateData = new Date(this.domain.ratingYear, this.domain.ratingMonth-1, 1);
        this.domain.toDateData = new Date((new Date(this.domain.ratingYear, this.domain.ratingMonth, 1)).getTime() - 1);
    }

    setQtyOnTime(deliveryPieces) : void {
        if (isNullOrUndefined(this.domain.poDelivery.deliveryPieces)) {
            this.domain.qtyOnTime = null;
        } else {
            this.domain.qtyOnTime = deliveryPieces.qtyOrdered - (deliveryPieces.qtyEarly + deliveryPieces.qtyLate);
        }
    }

    getValuesUsingLodash(srouce, chain) {
        let response = lodash.get(srouce, chain, null);
        response = response ? response : {};
        return response;
    }

    clickCalculate(paramasFromRatingHistoryTab) : void {
        if (this.validateRequestData(paramasFromRatingHistoryTab)) {
            let userData = this.angularDataService.getUser().getUserData();
            let params : SupplierPerformanceRequestDTO;
            if (paramasFromRatingHistoryTab) {
                params = paramasFromRatingHistoryTab;
                params.processType = SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.UI;
                params.debugMode = false;
            } else {
                if (this.domain.partNumber) {
                    this.angularDataService.addMRUEntry('partNumberMRU', this.domain.partNumber);
                }
                if (this.domain.supplier) {
                    this.angularDataService.addMRUEntry('supplierMRU', this.domain.supplier);
                }
                if (this.domain.commodityCode) {
                    this.angularDataService.addMRUEntry('commodityCodeMRU', this.domain.commodityCode);
                }
                params = {
                    "businessUnit":          userData.businessUnit,
                    "ratingBySupplier":      (this.domain.resultType === "bySupplier"),
                    "ratingByPartNumber":    (this.domain.resultType == "byPartNumber"),
                    "ratingByCommodityCode": this.domain.resultType == "byCommodityCode",
                    "supplier":              this.domain.supplier,
                    "siteCode":              this.siteCode,
                    "partNumber":            this.domain.partNumber,
                    "commodityCode":         this.domain.commodityCode,
                    "printGroup":            this.printGroup,
                    "ratingMonth":           this.domain.ratingMonth.toString(),
                    "ratingYear":            this.domain.ratingYear.toString(),
                    "processType":           SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE.UI,
                    "debugMode":             false
                };
            }

            this.tipSharedService.angularDataService.getProcessMonthlyResultsData(params).pipe(map(response => response.body))
                .subscribe(data => {
                    let message = data.message;
                    this.domain.currentResultType = this.domain.resultType;

                    if (message && message.indexOf("exception") >= 0) {
                        this.showWarningMessage(message);
                    } else {
                        this.domain.receivingDeliveryGridData = data.riDeliveries ? data.riDeliveries : [];
                        this.domain.poDeliveriesData = data.poDeliveries ? data.poDeliveries : [];
                        this.domain.receivingQualityData = data.riQualities ? data.riQualities : [];
                        this.domain.ncLineRecordsData = data.ncLineRecords ? data.ncLineRecords : [];
                        this.domain.caTransactionsData = data.caTransactions ? data.caTransactions : [];
                        this.domain.supplierQualitativeRecords = data.supplierQualitativeRecords ? data.supplierQualitativeRecords : [];

                        let spRatingResult : (SpRatingResult) = this.getValuesUsingLodash(data, 'spRatingResult');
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

                        let ncRate: (SpNcRate) = this.getValuesUsingLodash(spRatingResult, 'ncRate');
                        this.domain.ncRate.activeAbbr = ncRate.activity ? (ncRate.activity == 'NC' ? 'A' : ncRate.activity[0]) : null;
                        this.domain.qualitativeRate = spRatingResult.qualitativeRate;
                        let settings = (spRatingResult && spRatingResult.spSettings) ? spRatingResult.spSettings : {};
                        this.setSettings(settings);
                        this.domain.month1Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth1Matrix');
                        this.domain.month1Summary = spRatingResult.blendMonth1Summary;
                        this.domain.month3Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth3Matrix');
                        this.domain.month3Summary = spRatingResult.blendMonth3Summary;
                        this.domain.month6Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth6Matrix');
                        this.domain.month6Summary = spRatingResult.blendMonth6Summary;
                        this.domain.month12Matrix = this.getValuesUsingLodash(spRatingResult, 'blendMonth12Matrix');
                        this.domain.month12Summary = spRatingResult.blendMonth12Summary;

                        if (params.supplier == "%") {
                            this.warningMessage = this.lang().CALC_MASS_SUPPLIER_PERFORM;
                            this.showWarningMessage(this.warningMessage);
                        }
                        this.refreshDataSource.update(v => v + 1);
                    }
                });
        }
    }

    setSettings(spSettings: SpSettings) {
        this.domain.settings = spSettings;
        this.domain.settings.srNcScales = this.domain.settings.srNcScales ? this.domain.settings.srNcScales : [];
        this.domain.settings.srPoScales = this.domain.settings.srPoScales ? this.domain.settings.srPoScales : [];
        this.domain.settings.srRiScales = this.domain.settings.srRiScales ? this.domain.settings.srRiScales : [];
    }

    validateRequestData(fromRatingHistory) : boolean {
        let isValid: boolean = true;
        if (fromRatingHistory) {
            return isValid;
        }
        if (!this.yearValidation()) {
            isValid = isValid ? false : isValid;
            this.showWarningMessage(this.warningMessage);
        } else {
            if (!this.monthValidation()) {
                isValid = isValid ? false : isValid;
                this.showWarningMessage(this.warningMessage);
            }
        }
        if (isValid && this.ratingBySupplier) {
            if (!this.ratingBySupplierValidation()) {
                isValid = isValid ? false : isValid;
                this.showWarningMessage(this.warningMessage);
            }
        }
        if (isValid && this.ratingByPartNumber) {
            if (!this.ratingByPartNumberValidation()) {
                isValid = isValid ? false : isValid;
                this.showWarningMessage(this.warningMessage);
            }
        }
        if (isValid && this.ratingByCommodity) {
            if (!this.ratingByCommodityValidation()) {
                isValid = isValid ? false : isValid;
                this.showWarningMessage(this.warningMessage);
            }
        }

        return isValid;
    }

    yearValidation() : boolean {
        let isValid : boolean = true;
        if (this.domain.ratingYear == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid year.";
        } else {
            if (this.domain.ratingYear.toString().length < 4) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "Please enter a 4 digit year.";
            } else {
                var currDate = new Date();
                if (this.domain.ratingYear > currDate.getFullYear()) {
                    isValid = isValid ? false : isValid;
                    this.warningMessage = "The year cannot be greater than the current year.";
                }
            }
        }
        return isValid;
    }

    monthValidation() : boolean {
        let isValid : boolean = true;
        if (this.domain.ratingMonth == null) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter a valid month.";
        } else {
            var currDate = new Date();
            if (this.domain.ratingYear == currDate.getFullYear() && this.domain.ratingMonth > (currDate.getMonth() + 1)) {
                isValid = isValid ? false : isValid;
                this.warningMessage = "The month and year combination cannot be greater than the current month and year.";
            }
        }
        return isValid;
    }

    ratingBySupplierValidation() : boolean {
        let isValid : boolean = true;
        if (!(this.domain.supplier.length > 0) && !(this.printGroup.length > 0)) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier or Print Group.";
        }
        return isValid;
    }

    ratingByPartNumberValidation() : boolean {
        let isValid : boolean = true;
        if (!(this.domain.supplier.length > 0) && !(this.printGroup.length > 0) && !(this.domain.partNumber.length > 0)) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier, Print Group, or Part Number.";
        }

        return isValid;
    }

    ratingByCommodityValidation() : boolean{
        let isValid : boolean = true;
        if (!(this.domain.supplier.length > 0) && !(this.printGroup.length > 0) && !(this.domain.commodityCode.length > 0)) {
            isValid = isValid ? false : isValid;
            this.warningMessage = "Please enter Supplier, Print Group, or Commodity Code.";
        }
        return isValid;
    }

    showRatingCalculation(fieldName, result) : void {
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
        this.showWarningMessage(this.domain.formulaMessage);
    }

    prepareForumalaStringsForNc(formulaStrings) : void {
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

    prepareForumalaStringsForNonNc(fieldName, formulaStrings) : void {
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
                    [ this.domain.qtyOnTime,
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

    findSupplier(supplier) {
        //TODO will need the 'then' clause when service it created.
        let parms : SupplierNameRequestDTO = {
            "supplier":     supplier,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.getSupplierName(parms).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message == 'Invalid Supplier') {
                    this.domain.supplierDescription = data.message;
                } else {
                    this.domain.supplierDescription = data.supplierName;
                }
            });
    }

    selectResultType() {

    }
}