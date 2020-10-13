// LINT_TAG E9CFBE7F9BAE0CABE9624EF6814973A7F11178D5303F0BD5E1761D96332CE22C
'use strict';

class caListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // TODO Remove
    // getCAListData () {
    //     let userData = this.dataService.getUser().getUserData();
    //     let request = {
    //         "loginId":        userData.loginId,
    //         "supplier":       userData.restrictSupplier,
    //         "suppliers":      userData.suppliers,
    //         "businessUnit":   userData.businessUnit,
    //         "securityGroups": userData.securityGroups
    //     };
    //     return this.dataService.getCAList( request ).then( result => result.data );
    // }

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
                "dataType":  'string',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "dataType":  'string',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'caWhoResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "dataType":  'string',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDeptResp',
                "dataType":  'string',
                "caption":   lang.ASSIGNEE_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "dataType":  'string',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'caPn',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "dataType":  'string',
                "caption":   lang.PART_DESCRIPTION
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caModelNumber',
                "dataType":  'string',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyNc',
                "dataType":  'number',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'center',
                "dataField": 'caLotQty',
                "dataType":  'number',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyInsp',
                "dataType":  'number',
                "caption":   lang.QUANTITY_INSPECTED
            },
            {
                "alignment":          'center',
                "dataField":          'delayDays',
                "dataType":           'string',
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
                "dataType":           'string',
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
                "dataType":  'string',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'caPo',
                "dataType":  'string',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'caLn',
                "dataType":  'number',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caInspector',
                "dataType":  'string',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "dataType":  'string',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "dataType":  'string',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataType":  'string',
                "dataField": 'caSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDrawNum',
                "dataType":  'string',
                "caption":   lang.DRAWING_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDrawRev',
                "dataType":  'string',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'dateResponseReceived',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_ACTION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'caType',
                "dataType":  'string',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "dataType":  'number',
                "caption":   lang.CA_TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caBuyer',
                "dataType":  'string',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'caCommodity',
                "dataType":  'string',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caContract',
                "dataType":  'string',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "dataType":  'string',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'caPriority',
                "dataType":  'string',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'caNcnumber',
                "dataType":  'string',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caActionBy',
                "dataType":  'string',
                "caption":   lang.ACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caDateEff',
                // "dataType":  'string',
                "dataType":  "date",
                "caption":   lang.DATE_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectUnit',
                "dataType":  'string',
                "caption":   lang.UNIT_EFFECTIVE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caEffectQty',
                "dataType":  'number',
                "caption":   lang.QUANTITY_EFFECTIVE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinOh',
                "dataType":  'number',
                "caption":   lang.REINSPECTION_ON_HAND
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinAcc',
                "dataType":  'number',
                "caption":   lang.REINSPECTION_ACCEPTABLE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caReinDiscr',
                "dataType":  'number',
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
                "dataType":  'string',
                "caption":   lang.VERIFIED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_EXTENDED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'customerDueDate',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.CUSTOMER_DUE_DATE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'dateSubmitToCust',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_SUBMITTED_TO_CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'caFactoryCode',
                "dataType":  'string',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caLocation',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caPnRev',
                "dataType":  'string',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caProgramcode',
                "dataType":  'string',
                "caption":   lang.PROGRAM
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "dataType":  'string',
                "caption":   lang.GENERATED_FROM
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'modLinkSn',
                "dataType":  'number',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'casn',
                "dataType":  'number',
                "caption":   lang.CASN
            },
            {
                "alignment": 'center',
                "dataField": 'processDateCls',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caEndItemSn',
                "dataType":  'string',
                "caption":   lang.END_ITEM_SN
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'string',
                "caption":   lang.DATE_NEXT_ESCALATION_DUE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang.LAST_ESCALATION_LOGINID
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'customerCanumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER_CA_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caPartCriticality',
                "dataType":  'string',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "dataType":  'string',
                "caption":   lang.WORK_SUPERVISOR
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'lotNumber',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'firstPassYield',
                "dataType":  'string',
                "caption":   lang.FIRST_PASS_YIELD
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'firstPassApprovalDate',
                "dataType":  'string',
                "caption":   lang.FIRST_PASS_YIELD_APPROVAL_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "dataType":  'string',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.FLW_WHO_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'flwDateModified',
                "dataType":  'string',
                // "dataType":  "date",
                "caption":   lang.FLW_DATE_MODIFIED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'workCenterDesc',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.PCA_VERIFIED_BY_1
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'datePcaVerified',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.EFFECTIVENESS_VERIFIED_BY
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'dateEffectVerified',
                "dataType":  'string',
                "caption":   lang.DATE_EFFECTIVENESS_VERIFIED
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'caDocumentPriority',
                "dataType":  'string',
                "caption":   lang.DOCUMENT_PRIORITY
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'salesOrderNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_NUMBER
            },
            { // NEWLY ADDED
                "alignment": 'center',
                "dataField": 'salesOrderLineNumber',
                "dataType":  'string',
                "caption":   lang.SALES_ORDER_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "dataType":  'string',
                "caption":   lang.OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'processDateAppr',
                "dataType":  "date",
                "caption":   lang.DATE_APPROVED
            }
        ];
    }

    getDetailedPartListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'newCaLetter',
                "dataType":  'string',
                "caption":   lang.NEW_CA_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'caCategory',
                "dataType":  'string',
                "caption":   lang.NEW_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caCategoryDesc',
                "dataType":  'string',
                "caption":   lang.NEW_CATEGORY_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "dataType":  'string',
                "caption":   lang.NEW_PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "dataType":  'string',
                "caption":   lang.NEW_PROCESS_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.NEW_ERA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateEraComplete',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.NEW_CONTAINMENT_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainComplete',
                "dataType":  'string',
                "caption":   lang.NEW_DATE_CONTAINMENT_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainmentDue',
                "dataType":  'string',
                "caption":   lang.NEW_DATE_CONTAINMENT_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'wcaCaLetter',
                "dataType":  'string',
                "caption":   lang.WCA_CA_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "dataType":  'string',
                "caption":   lang.WCA_CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeLongDesc',
                "dataType":  'string',
                "caption":   lang.WCA_CAUSE_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "dataType":  'string',
                "caption":   lang.WCA_CORRECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "dataType":  'string',
                "caption":   lang.WCA_CORRECT_CODE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'actionDueDate',
                "dataType":  'string',
                "caption":   lang.WCA_ACTION_DUE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.WCA_FIRST_PASS_YIELD
            },
            {
                "alignment": 'center',
                "dataField": 'wcaFirstPassApprovalDate',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.WCA_RCA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRcaDefined',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.WCA_PCA_PERFORMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'wcaDatePcaDefined',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.WCA_HUMAN_FACTOR_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'subtierSupplier',
                "dataType":  'string',
                "caption":   lang.WCA_SUBTIER_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'wclCaLetter',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.WCL_TEAM_RECOGNIZED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateTeamRecognized',
                "dataType":  'string',
                "caption":   lang.WCL_DATE_TEAM_RECOGNIZED
            },
            {
                "alignment": 'center',
                "dataField": 'totalCostIncurred',
                "dataType":  'string',
                "caption":   lang.TOTAL_COST_INCURRED_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'totalCostRecovered',
                "dataType":  'string',
                "caption":   lang.TOTAL_COST_RECOVERED_POP_UP
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryPct',
                "dataType":  'string',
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
                "dataType":  'string',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "dataType":  'string',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "dataType":  'string',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "dataType":  'string',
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
