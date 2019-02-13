// LINT_TAG 492A21DE702B3F1C740BFB8F4C445AF4931023EF486FF05C47130AE9CEDC68B4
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

    getCaData ( data ) {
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
        return this.dataService.getCaRecord( request ).then( result => result.data );
    }

    getSummaryPartListGridColumns ( lang ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'delayDays',
                "caption":   lang.DELAY_DAYS,
                "calculateCellValue": (data) => {
                    let hours = (data.totalDelayMin % (24 * 60)) / 60;
                    let minutes = data.totalDelayMin % 60;
                    let adjustedHours = ((data.totalDelayMin - minutes) % (24 * 60)) / 60;
                    let days = (data.totalDelayMin - (hours * 60)) / (24 * 60);
                    return lang.DELAY_DAYS_VALUE.replace('%1%', days).replace('%2%', adjustedHours);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'delayHours',
                "caption":   lang.DELAY_HOURS,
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
                "dataField": 'processDateCls',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "caption":   lang.CA_SUMMARY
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
            {
                "alignment": 'center',
                "dataField": 'partOnHold',
                "caption":   lang.PART_ON_HOLD
            },
            {
                "alignment": 'center',
                "dataField": 'caPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caLn',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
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
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyNc',
                "caption":   lang.QUANTITY_NC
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
                "dataField": 'caSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateResponseReceived',
                "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  "date",
                "caption":   lang.DATE_ACTION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.TYPE_REVISION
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
                "dataType":  "date",
                "caption":   lang.DATE_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectUnit',
                "caption":   lang.UNIT_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwOk',
                "caption":   lang.VERIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwDate',
                "dataType":  "date",
                "caption":   lang.DATE_VERIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  "date",
                "caption":   lang.DATE_EXTENDED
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
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repeatDiscrepancy',
                "caption":   lang.REPEAT_DISCREPANCY
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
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
                "dataType":  "date",
                "caption":   lang.FLW_DATE_MODIFIED
            }
        ];
    }


    getDetailedPartListGridColumns ( lang ) {
        return [
            {
                alignment: 'center',
                dataField: 'newCaLetter',
                caption:   lang.NEW_CA_LETTER
            },
            {
                alignment: 'center',
                dataField: 'caCategory',
                caption:   lang.NEW_CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'caCategoryDesc',
                caption:   lang.NEW_CATEGORY_CODE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'processCode',
                caption:   lang.NEW_PROCESS_CODE
            },
            {
                alignment: 'center',
                dataField: 'processDesc',
                caption:   lang.NEW_PROCESS_CODE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'defectLocation',
                caption:   lang.NEW_DEFECT_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'd2ProblemDefined',
                caption:   lang.NEW_D2_PROBLEM_DEFINED,
                dataType:  'boolean',
                calculateCellValue: data => data.d2ProblemDefined == 'T'
            },
            {
                alignment: 'center',
                dataField: 'eraImplemented',
                caption:   lang.NEW_ERA_IMPLEMENTED,
                dataType:  'boolean',
                calculateCellValue: data => data.eraImplemented == 'T'
            },
            {
                alignment: 'center',
                dataField: 'eraPerformedBy',
                caption:   lang.NEW_ERA_PERFORMED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateEraComplete',
                caption:   lang.NEW_DATE_ERA_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'containImplemented',
                caption:   lang.NEW_CONTAINMENT_IMPLEMENTED,
                dataType:  'boolean',
                calculateCellValue: data => data.containImplemented == 'T'
            },
            {
                alignment: 'center',
                dataField: 'containPerformedBy',
                caption:   lang.NEW_CONTAINMENT_PERFORMED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateContainComplete',
                caption:   lang.NEW_DATE_CONTAINMENT_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'dateContainmentDue',
                caption:   lang.NEW_DATE_CONTAINMENT_DUE
            },
            {
                alignment: 'center',
                dataField: 'wcaCaLetter',
                caption:   lang.WCA_CA_LETTER
            },
            {
                alignment: 'center',
                dataField: 'causeCode',
                caption:   lang.WCA_CAUSE_CODE
            },
            {
                alignment: 'center',
                dataField: 'causeLongDesc',
                caption:   lang.WCA_CAUSE_CODE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'correctCode',
                caption:   lang.WCA_CORRECT_CODE
            },
            {
                alignment: 'center',
                dataField: 'correctLongDesc',
                caption:   lang.WCA_CORRECT_CODE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'actionDueDate',
                caption:   lang.WCA_ACTION_DUE_DATE
            },
            {
                alignment: 'center',
                dataField: 'costOfQuality',
                caption:   lang.WCA_COST_OF_QUALITY
            },
            {
                alignment: 'center',
                dataField: 'detailTaskPlanReq',
                caption:   lang.WCA_DETAIL_TASK_PLANNING_REQUIRED,
                dataType:  'boolean',
                calculateCellValue: data => data.detailTaskPlanReq == 'T'
            },
            {
                alignment: 'center',
                dataField: 'preventiveAction',
                caption:   lang.WCA_PREVENTATIVE_ACTION,
                dataType:  'boolean',
                calculateCellValue: data => data.preventiveAction == 'T'
            },
            {
                alignment: 'center',
                dataField: 'correctiveAction',
                caption:   lang.WCA_CORRECTIVE_ACTION,
                dataType:  'boolean',
                calculateCellValue: data => data.correctiveAction == 'T'
            },
            {
                alignment: 'center',
                dataField: 'firstPassYield',
                caption:   lang.WCA_FIRST_PASS_YIELD
            },
            {
                alignment: 'center',
                dataField: 'firstPassApprovalDate',
                caption:   lang.WCA_FIRST_PASS_YIELD_APPROVAL_DATE
            },
            {
                alignment: 'center',
                dataField: 'rcaDefined',
                caption:   lang.WCA_RCA_DEFINED,
                dataType:  'boolean',
                calculateCellValue: data => data.rcaDefined == 'T'
            },
            {
                alignment: 'center',
                dataField: 'rcaPerformedBy',
                caption:   lang.WCA_RCA_PERFORMED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRcaDefined',
                caption:   lang.WCA_DATE_RCA_DEFINED
            },
            {
                alignment: 'center',
                dataField: 'pcaDefined',
                caption:   lang.WCA_PCA_DEFINED,
                dataType:  'boolean',
                calculateCellValue: data => data.pcaDefined == 'T'
            },
            {
                alignment: 'center',
                dataField: 'pcaPerformedBy',
                caption:   lang.WCA_PCA_PERFORMED_BY
            },
            {
                alignment: 'center',
                dataField: 'datePcaDefined',
                caption:   lang.WCA_DATE_PCA_DEFINED
            },
            {
                alignment: 'center',
                dataField: 'humanFactorContribution',
                caption:   lang.WCA_HUMAN_FACTOR_CONTRIBUTION,
                dataType:  'boolean',
                calculateCellValue: data => data.humanFactorContribution == 'T'
            },
            {
                alignment: 'center',
                dataField: 'humanFactorCategory',
                caption:   lang.WCA_HUMAN_FACTOR_CATEGORY
            },
            {
                alignment: 'center',
                dataField: 'subtierSupplier',
                caption:   lang.WCA_SUBTIER_SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'wclCaLetter',
                caption:   lang.WCL_CA_LETTER
            },
            {
                alignment: 'center',
                dataField: 'teamRecognized',
                caption:   lang.WCL_TEAM_RECOGNIZED,
                dataType:  'boolean',
                calculateCellValue: data => data.teamRecognized == 'T'
            },
            {
                alignment: 'center',
                dataField: 'teamRecognizedBy',
                caption:   lang.WCL_TEAM_RECOGNIZED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateTeamRecognized',
                caption:   lang.WCL_DATE_TEAM_RECOGNIZED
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
