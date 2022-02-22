// LINT_TAG 4AB3C644CB571D33334D4538FDFF28453860095C68F7FB4EA1F35D7A68E3AA6F
'use strict';

class NonTraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveRiSubTierAssociation(params) {
        return this.dataService.saveRiSubTierAssociation(params).then(result => result.data);
    }

    getConfigurationForNonTraceableRI ( params ) {
        return this.dataService.getConfigurationForNonTraceableRI( params ).then ( data => data.data );
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [ {
            "alignment": 'center',
            "dataField": 'ncnumber',
            "caption":   lang.NC_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'ncStatus',
            "caption":   lang.STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'ncQtyNc',
            "caption":   lang.QUANTITY
        },
        {
            "alignment": 'center',
            "dataField": 'modLinkFrom',
            "caption":   lang.LINKED_MODULE
        },
        ];
        return columns;
    }

    getConfigurationPartRev(params) {
        return this.dataService.getConfigurationPartRev(params).then(data => data.data);
    }

    getTraceableBOMUpper(params) {
        return this.dataService.getTraceableBOMUpper(params).then(data => data.data);
    }

    getTccTop() {
        let tccTopView = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openTccWorkOrderFind",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openTccPartFind"
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle() {
        let tccMiddleView = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom() {
        let tccBottomView = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    getBomPartRevListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            }

        ];
    }

    createTc(params) {
        return this.dataService.createTc(params).then(data => data.data);
    }

    static factory(dataService) {
        return new NonTraceableResultService(dataService);
    }
}

NonTraceableResultService.factory.$inject = [ 'dataService' ];
export default NonTraceableResultService;
