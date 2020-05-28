// LINT_TAG 808536E9A8E3F5D1A490DCC9DB1CC5F9CB99C84B57ABC9047297C84DDD2DC5CF
'use strict';
import $log from 'hlog';

class faiListService {
    constructor ( dataService ) {
        $log.info( "faiListService" );
        this.dataService = dataService;
    }

    getFaiListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'firstDate',
                "caption":   lang.DATE_FAI,
                "dataType":  "date",
                // "format":    "shortDateShortTime",
            },
            {
                "alignment": "center",
                "dataField": 'faiComplete',
                "caption":   lang.FIRST_ARTICLE_INSPECTION_COMPLETE
            },
            {
                "alignment": "center",
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "caption":   lang.DATE_COMPLETED,
                "dataType":  "date",
                // "format":    "shortDateShortTime",
            },
            {
                "alignment": "center",
                "dataField": 'forceFiOnNextR',
                "caption":   lang.REACTIVATE_FAI
            },
            {
                "alignment": "center",
                "dataField": 'reasonForReactivation',
                "caption":   lang.REACTIVATE_REASON
            },
            {
                "alignment": "center",
                "dataField": 'partType',
                "caption":   lang.PART_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'faiType',
                "caption":   lang.FAI_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'reason',
                "caption":   lang.PARTIAL_REASON
            },
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'reviewedBy',
                "caption":   lang.REVIEWED_BY
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang.DATE_REVIEW,
                "dataType":  "date",
                // "format":    "shortDateShortTime",
            },
            {
                "alignment": "center",
                "dataField": 'faiOrgCode',
                "caption":   lang.FAI_SUPPLIER
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'hardCopy',
                "caption":   lang.HARD_COPY_PRINTOUT_ON_FILE
            },
            {
                "alignment": "center",
                "dataField": 'designChange',
                "caption":   lang.DESIGN_CHANGE
            },
            {
                "alignment": "center",
                "dataField": 'configEffectiveDate',
                "caption":   lang.CONF_EFFECTIVE_DATE,
                "dataType":  "date",
                // "format":    "shortDateShortTime",
            },
            {
                "alignment": "center",
                "dataField": 'mfgSources',
                "caption":   lang.MANUFACTURING_SOURCES
            },
            {
                "alignment": "center",
                "dataField": 'mfgProcesses',
                "caption":   lang.MANUFACTURING_PROCESSES
            },
            {
                "alignment": "center",
                "dataField": 'mfgInspMethods',
                "caption":   lang.MANUFACTURING_INSPECTION_METHODS
            },
            {
                "alignment": "center",
                "dataField": 'mfgLocation',
                "caption":   lang.MANUFACTURING_LOCATION
            },
            {
                "alignment": "center",
                "dataField": 'toolingMaterials',
                "caption":   lang.TOOLING_MATERIALS
            },
            {
                "alignment": "center",
                "dataField": 'naturalManMadeEvent',
                "caption":   lang.NATURAL_MAN_MADE_EVENT
            },
            {
                "alignment": "center",
                "dataField": 'productionLapse',
                "caption":   lang.PRODUCTION_LAPSE
            },
            {
                "alignment": "center",
                "dataField": 'faiOther',
                "caption":   lang.OTHER
            },
            {
                "alignment": "center",
                "dataField": 'supersededPartNumber',
                "caption":   lang.SUPERSEDED_PART
            },
            {
                "alignment": "center",
                "dataField": 'supersededPartRevision',
                "caption":   lang.SUPERSEDED_PARTREV
            },
            {
                "alignment": "center",
                "dataField": 'customerApprovalReq',
                "caption":   lang.CUSTOMER_APPROVAL_REQUIRED
            },
            {
                "alignment": "center",
                "dataField": 'customerEngEval',
                "caption":   lang.CUSTOMER_ENGINEERING_EVALUATION
            },
            {
                "alignment": "center",
                "dataField": 'customerOversightReq',
                "caption":   lang.CUSTOMER_OVERSIGHT_REQUIRED
            },
            {
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": "center",
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": "center",
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  "date",
                "format":    "shortDateShortTime",
            }
        ];
    }

    static factory ( dataService ) {
        return new faiListService( dataService );
    }
}

faiListService.factory.$inject = [ 'dataService' ];
export default faiListService;
