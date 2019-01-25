// LINT_TAG D00B5CD3DA946BEEA2ED8A5DE970A67EBAB468447D989A4D1E0BEE6D174EFFB7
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
                "id": "gtsn",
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
                "id": "pmType",
                "alignment": "center",
                "dataField": 'pmType',
                "caption":   lang.PM_TYPE
            },
            {
                "id": "crCommRefNum",
                "alignment": "center",
                "dataField": 'crCommRefNum',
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
                "id": "pmDueDate",
                "alignment": "center",
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_CURRENT_PM_DUE
            },
            {
                "id": "nextPmDate",
                "alignment": "center",
                "dataField": 'nextPmDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "id": "crCalDueDate",
                "alignment": "center",
                "dataField": 'crCalDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_DUE
            },
            {
                "id": "nextCalDate",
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
                "id": "crSiteCode",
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
                "id": "calAdjReq",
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
                "id": "toolFamily",
                "alignment": "center",
                "dataField": 'toolFamily',
                "caption":   lang.ASSET_FAMILY
            },
            {
                "id": "gtPmSn",
                "alignment": "center",
                "dataField": 'gtPmSn',
                "caption":   lang.GT_PM_SN
            },
            {
                "id": "modelNum",
                "alignment": "center",
                "dataField": 'modelNum',
                "caption":   lang.MODEL_NUMBER
            },
            {
                "id": "owningDepartment",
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

gtProcessListService.factory.$inject = ['dataService'];
export default gtProcessListService;