// LINT_TAG A5D4006D9DD65CCFC73B424B14B1C68115A87EEE3E206B1A8776F09F96589FCA
'use strict';

class caListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // TODO Remove
    getCAListData () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":        userData.loginId,
            "supplier":       userData.restrictSupplier,
            "suppliers":      userData.suppliers,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        return this.dataService.getCAList( request ).then( result => result.data );
    }

    getCaTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeList( request ).then( result => result.data );
    }

    getCaData ( data, hideLoadPanel ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode":       data.siteCode,
            "businessUnit":   userData.businessUnit,
            "casn":           data.casn,
            "typeRev":        data.typeRev,
            "caType":         data.caType,
            "loginId":        userData.loginId,
            "isCaViewOnly":   data.isCaViewOnly
        };
        return this.dataService.getCaRecord( request, hideLoadPanel ).then( result => result.data );
    }

    getSummaryPartListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'caWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDeptResp',
                "caption":   lang.ASSIGNEE_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'caPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caModelNumber',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyNc',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'center',
                "dataField": 'caLotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyInsp',
                "caption":   lang.QUANTITY_INSPECTED
            },
            {
                "alignment":          'center',
                "dataField":          'delayDays',
                "caption":            lang.DELAY_DAYS,
                "calculateCellValue": (data) => {
                    let hours = (data.totalDelayMin % (24 * 60)) / 60;
                    let minutes = data.totalDelayMin % 60;
                    let adjustedHours = ((data.totalDelayMin - minutes) % (24 * 60)) / 60;
                    let days = (data.totalDelayMin - (hours * 60)) / (24 * 60);
                    return lang.DELAY_DAYS_VALUE.replace('%1%', days).replace('%2%', adjustedHours);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'delayHours',
                "caption":            lang.DELAY_HOURS,
                "calculateCellValue": (data) => {
                    let minutes = data.totalDelayMin % 60;
                    let hours = (data.totalDelayMin - minutes) / 60;
                    return lang.DELAY_HOURS_VALUE.replace('%1%', hours).replace('%2%', minutes);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'caDateCreat',
                "dataType":  "date",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'dateIdentified',
                "dataType":  "date",
                "caption":   lang.DATE_IDENTIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'caPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'caLn',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caInspector',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDrawNum',
                "caption":   lang.DRAWING_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDrawRev',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                // "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'dateResponseReceived',
                // "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                // "dataType":  "date",
                "caption":   lang.DATE_ACTION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.CA_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'caCommodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caContract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'caPriority',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'caNcnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caActionBy',
                "caption":   lang.ACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectivity',
                // "dataType":  "date",
                "caption":   lang.DATE_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectUnit',
                "caption":   lang.UNIT_EFFECTIVE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caEffectQty',
                "caption":   lang.QUANTITY_EFFECTIVE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinOh',
                "caption":   lang.REINSPECTION_ON_HAND
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinAcc',
                "caption":   lang.REINSPECTION_ACCEPTABLE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinDiscr',
                "caption":   lang.REINSPECTION_DISCREPANT
            },
            {
                "alignment":          'center',
                "dataField":          'caFlwOk',
                "caption":            lang.VERIFIED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.caFlwOk == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwDate',
                "dataType":  "date",
                "caption":   lang.DATE_VERIFIED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caFlwWho',
                "caption":   lang.VERIFIED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                // "dataType":  "date",
                "caption":   lang.DATE_EXTENDED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'customerDueDate',
                // "dataType":  "date",
                "caption":   lang.CUSTOMER_DUE_DATE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'dateSubmitToCust',
                // "dataType":  "date",
                "caption":   lang.DATE_SUBMITTED_TO_CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caProgramcode',
                "caption":   lang.PROGRAM
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "caption":   lang.GENERATED_FROM
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'modLinkSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'casn',
                "caption":   lang.CASN
            },
            {
                "alignment": 'center',
                "dataField": 'processDateCls',
                // "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caEndItemSn',
                "caption":   lang.END_ITEM_SN
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'repeatDiscrepancy',
                "caption":            lang.REPEAT_DISCREPANCY,
                "dataType":           'boolean',
                "calculateCellValue": data => data.repeatDiscrepancy == 'T'
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang.LAST_ESCALATION_LOGINID
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'customerCanumber',
                "caption":   lang.CUSTOMER_CA_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caPartCriticality',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'lotNumber',
                "caption":   lang.LOT_CODE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'firstPassYield',
                "caption":   lang.FIRST_PASS_YIELD
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'firstPassApprovalDate',
                "caption":   lang.FIRST_PASS_YIELD_APPROVAL_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'flwWhoModified',
                "caption":   lang.FLW_WHO_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'flwDateModified',
                // "dataType":  "date",
                "caption":   lang.FLW_DATE_MODIFIED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workCenterDesc',
                "caption":   lang.WORK_CENTER_DESCRIPTION
            },
            { // NEWLY ADDED
                "alignment":          'center',
                "dataField":          'pcaEffectivityVerified',
                "caption":            lang.PCA_EFFECTIVITY_VERIFIED_1,
                "dataType":           'boolean',
                "calculateCellValue": data => data.pcaEffectivityVerified == 'T'
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'pcaVerifiedBy',
                "caption":   lang.PCA_VERIFIED_BY_1
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'datePcaVerified',
                "caption":   lang.DATE_PCA_VERIFIED_1
            },
            { // NEWLY ADDED
                "alignment":          'center',
                "dataField":          'effectVerified',
                "caption":            lang.EFFECTIVENESS_VERIFIED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.effectVerified == 'T'
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'effectVerifiedBy',
                "caption":   lang.EFFECTIVENESS_VERIFIED_BY
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'dateEffectVerified',
                "caption":   lang.DATE_EFFECTIVENESS_VERIFIED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDocumentPriority',
                "caption":   lang.DOCUMENT_PRIORITY
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "caption":   lang.SALES_ORDER_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "caption":   lang.SALES_ORDER_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
    }

    getDetailedPartListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'newCaLetter',
                "caption":   lang.NEW_CA_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'caCategory',
                "caption":   lang.NEW_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caCategoryDesc',
                "caption":   lang.NEW_CATEGORY_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.NEW_PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.NEW_PROCESS_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.NEW_DEFECT_LOCATION
            },
            {
                "alignment":          'center',
                "dataField":          'd2ProblemDefined',
                "caption":            lang.NEW_D2_PROBLEM_DEFINED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.d2ProblemDefined == 'T'
            },
            {
                "alignment":          'center',
                "dataField":          'eraImplemented',
                "caption":            lang.NEW_ERA_IMPLEMENTED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.eraImplemented == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'eraPerformedBy',
                "caption":   lang.NEW_ERA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateEraComplete',
                "caption":   lang.NEW_DATE_ERA_COMPLETE
            },
            {
                "alignment":          'center',
                "dataField":          'containImplemented',
                "caption":            lang.NEW_CONTAINMENT_IMPLEMENTED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.containImplemented == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'containPerformedBy',
                "caption":   lang.NEW_CONTAINMENT_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainComplete',
                "caption":   lang.NEW_DATE_CONTAINMENT_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainmentDue',
                "caption":   lang.NEW_DATE_CONTAINMENT_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'wcaCaLetter',
                "caption":   lang.WCA_CA_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.WCA_CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeLongDesc',
                "caption":   lang.WCA_CAUSE_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.WCA_CORRECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.WCA_CORRECT_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'actionDueDate',
                "caption":   lang.WCA_ACTION_DUE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "caption":   lang.WCA_COST_OF_QUALITY
            },
            {
                "alignment":          'center',
                "dataField":          'detailTaskPlanReq',
                "caption":            lang.WCA_DETAIL_TASK_PLANNING_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.detailTaskPlanReq == 'T'
            },
            {
                "alignment":          'center',
                "dataField":          'preventiveAction',
                "caption":            lang.WCA_PREVENTATIVE_ACTION,
                "dataType":           'boolean',
                "calculateCellValue": data => data.preventiveAction == 'T'
            },
            {
                "alignment":          'center',
                "dataField":          'correctiveAction',
                "caption":            lang.WCA_CORRECTIVE_ACTION,
                "dataType":           'boolean',
                "calculateCellValue": data => data.correctiveAction == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'wcaFirstPassYield',
                "caption":   lang.WCA_FIRST_PASS_YIELD
            },
            {
                "alignment": 'center',
                "dataField": 'wcaFirstPassApprovalDate',
                "caption":   lang.WCA_FIRST_PASS_YIELD_APPROVAL_DATE
            },
            {
                "alignment":          'center',
                "dataField":          'rcaDefined',
                "caption":            lang.WCA_RCA_DEFINED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.rcaDefined == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'rcaPerformedBy',
                "caption":   lang.WCA_RCA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRcaDefined',
                "caption":   lang.WCA_DATE_RCA_DEFINED
            },
            {
                "alignment":          'center',
                "dataField":          'wcaPcaDefined',
                "caption":            lang.WCA_PCA_DEFINED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.pcaDefined == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'wcaPcaPerformedBy',
                "caption":   lang.WCA_PCA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'wcaDatePcaDefined',
                "caption":   lang.WCA_DATE_PCA_DEFINED
            },
            {
                "alignment":          'center',
                "dataField":          'humanFactorContribution',
                "caption":            lang.WCA_HUMAN_FACTOR_CONTRIBUTION,
                "dataType":           'boolean',
                "calculateCellValue": data => data.humanFactorContribution == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'humanFactorCategory',
                "caption":   lang.WCA_HUMAN_FACTOR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'subtierSupplier',
                "caption":   lang.WCA_SUBTIER_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'wclCaLetter',
                "caption":   lang.WCL_CA_LETTER
            },
            {
                "alignment":          'center',
                "dataField":          'teamRecognized',
                "caption":            lang.WCL_TEAM_RECOGNIZED,
                "dataType":           'boolean',
                "calculateCellValue": data => data.teamRecognized == 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'teamRecognizedBy',
                "caption":   lang.WCL_TEAM_RECOGNIZED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateTeamRecognized',
                "caption":   lang.WCL_DATE_TEAM_RECOGNIZED
            },
            {
                "alignment": 'center',
                "dataField": 'totalCostIncurred',
                "caption":   lang.TOTAL_COST_INCURRED_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'totalCostRecovered',
                "caption":   lang.TOTAL_COST_RECOVERED_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryPct',
                "caption":   lang.RECOVERY_PERCENTAGE_POP_UP
            }
        ];
    }

    getListGridColumns (lang) {
        let columns = this.getSummaryPartListGridColumns(lang);
        let detailedColumns = this.getDetailedPartListGridColumns(lang);
        return columns.concat(detailedColumns);
    }

    getCaTypeListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
    }

    static factory ( dataService ) {
        return new caListService( dataService );
    }
}

caListService.factory.$inject = [ 'dataService' ];
export default caListService;
