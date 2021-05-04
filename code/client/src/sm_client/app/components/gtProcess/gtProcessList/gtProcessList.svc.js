// LINT_TAG 9DE549609BA0D19F672B69D65B10967CF6564963D1142BB2E65ED648F6E1950C
'use strict';
import $log from 'hlog';

class gtProcessListService {
    constructor(dataService) {
        $log.info("gtProcessListService");
        this.dataService = dataService;
    }

    queryGtProcessList(params) {
        return this.dataService.queryGtProcessList(params).then(result => result.data);
    }

    getGtProcessListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'gtsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'inspStatus',
                "caption":   lang.INSPECTION_STATUS
            },
            {
                "alignment": "center",
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": "center",
                "dataField": 'pmType',
                "caption":   lang.PM_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'procedureCodeToDisplay',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'startDate',
                "dataType":  'date',
                "caption":   lang.DATE_STARTED
            },
            {
                "alignment": "center",
                "dataField": 'calAuthor',
                "caption":   lang.STARTED_BY
            },
            {
                "alignment": "center",
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_CURRENT_PM_DUE
            },
            {
                "alignment": "center",
                "dataField": 'nextPmDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment": "center",
                "dataField": 'crCalDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_DUE
            },
            {
                "alignment": "center",
                "dataField": 'nextCalDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_DUE
            },
            {
                "alignment": "center",
                "dataField": 'crCertificateNum',
                "caption":   lang.CERTIFICATION_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ncsn',
                "caption":   lang.NCNUMBER
            },
            {
                "alignment": "center",
                "dataField": 'completeDate',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": "center",
                "dataField": 'endLoginid',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": "center",
                "dataField": 'vNumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": "center",
                "dataField": 'vName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": "center",
                "dataField": 'crSiteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   lang.LOCATION_COMMENTS
            },
            {
                "alignment": "center",
                "dataField": 'calAdjReq',
                "caption":   lang.CALIBRATE_W_ADJUST
            },
            {
                "alignment": "center",
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": "center",
                "dataField": 'gtype',
                "caption":   lang.ASSET_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'toolFamily',
                "caption":   lang.ASSET_FAMILY
            },
            {
                "alignment": "center",
                "dataField": 'gtPmSn',
                "caption":   lang.GT_PM_SN
            },
            {
                "alignment": "center",
                "dataField": 'modelNum',
                "caption":   lang.MODEL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'owningDepartment',
                "caption":   lang.OWNING_DEPARTMENT
            },
            {
                "alignment": "center",
                "dataField": 'gtStatusCode',
                "caption":   lang.ASSET_STATUS
            },
            {
                "alignment": "center",
                "dataField": 'toolCriticalityCode',
                "caption":   lang.ASSET_CRITICALITY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'priority',
                "caption":   lang.PRIORITY
            }
        ];
    }

    static factory(dataService) {
        return new gtProcessListService(dataService);
    }
}

gtProcessListService.factory.$inject = [ 'dataService' ];
export default gtProcessListService;