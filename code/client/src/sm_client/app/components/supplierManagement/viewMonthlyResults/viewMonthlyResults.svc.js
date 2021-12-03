// LINT_TAG 7FD3CB7DE1D155949B7B4A7BDC9948C912CC71A16B7EB632BE90D5722CE56E8C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class ViewMonthlyResultsService {
    constructor(dataService) {
        this.dataService = dataService;
        this.viewMonthlyResults = {};
        this.resultsFilters = {};
        this.supplier = "";
        this.monthlyResultList = [];
        this.monthlyResultBySupplier = [];
        this.monthlyResultByPart = [];
        this.monthlyResultByCommodity = [];
        this.listLoaded = false;
        this.supplierType = "";
        this.supplierCategory = "";
        this.parentSupplierId = "";
        this.surveyApprovalClass = "";

        this.multipleSuppliers = false;
        this.sortedFilteredSupplierList = [];
        this.supplierIndex = 0;

        this.multipleSelection = false;

        this.currentlySelectedSupplierRow = {};
        this.resetMonthlyResultsDataFilters();

        this.vari = this.dataService.returnLanguage();
    }

    getSelectedSupplierMonthlyResults(supplierId) {
        let params = angular.merge(this.getParamBase(), this.resultsFilters);
        params.supplier = [ supplierId ];

        this.dataService.getMonthlyResultsByCalcTypeLists(params).then(data => {
            let message = data.data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMess').modal('show');
            } else {
                //$log.info('data.data', data.data);

                this.monthlyResultBySupplier = data.data.monthlyResultBySupplier;
                this.monthlyResultByPart = data.data.monthlyResultByPart;
                this.monthlyResultByCommodity = data.data.monthlyResultByCommodity;
            }
        });
    }

    getDefaultResultsData(suppliers) {
        let params = null;
        if (suppliers && suppliers.length > 0) {
            $log.info("getDefaultResultsData: " + suppliers.length);
            params = this.getParamBase();
            params.supplier = suppliers;
        }
        if (params) {
            this.getResultsData(params);
        }
    }

    getMonthlyResultsData() {
        let params = angular.merge(this.getParamBase(), this.resultsFilters);
        if (lodash.get(this, "supplier", null)) {
            params.supplier = [ this.supplier ];
        }

        if (lodash.get(this, "supplierType.vendorType", null)) {
            params.supplierType = this.supplierType.vendorType;
        }

        if (lodash.get(this, "supplierCategory.srCategory", null)) {
            params.supplierCategory = this.supplierCategory.srCategory;
        }

        if (lodash.get(this, "parentSupplierId", null)) {
            params.parentSupplierId = this.parentSupplierId;
        }

        if (lodash.get(this, "surveyApprovalClass", null)) {
            params.surveyApprovalClass = this.surveyApprovalClass;
        }

        this.getResultsData(params);
    }

    getResultsData(params) {
        if (params) {
            if (this.supplier) {
                this.dataService.addMRUEntry('supplierMRU', this.supplier);
            }
            this.dataService.getMonthlyResultsLists(params).then(data => {
                let message = data.data.message;
                if (message && data.data.messageType != "INFO") {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    // angular.element('#tabSupplierGridView').trigger('click');
                    angular.element('#warningMess').modal('show');
                } else {
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMess').modal('show');
                    }
                    this.monthlyResultList = data.data.monthlyResultList;
                    this.monthlyResultBySupplier = data.data.monthlyResultBySupplier;
                    this.monthlyResultByPart = data.data.monthlyResultByPart;
                    this.monthlyResultByCommodity = data.data.monthlyResultByCommodity;
                    this.sortedFilteredSupplierList = data.data.monthlyResultList;
                    if (this.monthlyResultList && this.monthlyResultList.length > 0) {
                        this.supplierIndex = 0;
                        this.multipleSuppliers = true;
                    } else {
                        this.currentlySelectedSupplierRow = {};
                        this.resultsFilters.supplierHeader = "";
                        this.resultsFilters.supplierNameHeader = "";
                        this.resultsFilters.businessUnitHeader = "";
                        this.multipleSuppliers = false;
                    }
                    this.listLoaded = true;
                    angular.element('#tabSupplierGridView').trigger('click');
                }
            });
        }
    }

    resetMonthlyResultsDataFilters() {
        //Main Page Variables
        this.resultsFilters.supplierHeader = "";
        this.resultsFilters.supplierNameHeader = "";
        this.resultsFilters.businessUnitHeader = "";

        // Search Parameters
        this.supplier = "";
        this.supplierType = "";
        this.supplierCategory = "";
        this.parentSupplierId = "";
        this.surveyApprovalClass = "";
        this.resultsFilters.supplierName = "";
        this.resultsFilters.supplierType = "";
        this.resultsFilters.supplierCategory = "";
        this.resultsFilters.city = "";
        this.resultsFilters.state = "";
        this.resultsFilters.printGroup = "";
        this.resultsFilters.ratingMonth = "";
        this.resultsFilters.ratingYear = "";
        this.resultsFilters.riActivity = "";
        this.resultsFilters.partentSupplierId = "";
        this.resultsFilters.surveyApprovalClass = "";
        this.resultsFilters.orderBy = "S";
    }

    getCommodityNumberGridColumns(lang) {
        let columns = this.getSupplierAndCommodityGridColumns(lang);
        return columns;
    }

    getPartNumberGridColumns(lang) {
        let columns = this.getSupplierAndPartGridColumns(lang);
        return columns;
    }

    getSupplierGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.RI_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO_VALUE,
            },
            {
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getSupplierGridViewColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPPLIER_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpStatus',
                "caption":   lang.SM_MRP_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "caption":   lang.PRINT_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierId',
                "caption":   lang.SM_PARENT_SUPPLIER_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'surveyApprovalClass',
                "caption":   lang.SURVEY_APPROVAL_CLASS,
            },
        ];
        return columns;
    }

    getSupplierAndPartGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.RI_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO_VALUE,
            },
            {
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getSupplierAndCommodityGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.RI_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO,
            },
            {
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'yieldPercent',
                "caption":   lang.DPMO_YIELD_PERCENT,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();

        return {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit
        };
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ViewMonthlyResultsService(dataService);
    }
}
ViewMonthlyResultsService.factory.$inject = [ 'dataService' ];
export default ViewMonthlyResultsService;