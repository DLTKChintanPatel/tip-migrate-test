// LINT_TAG 11312C7609EC26F01E2E615C9C52342F5D721607B178CDEA3AEA57E1A115DDEF
'use strict';

class TraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    splitRiTransact(params) {
        return this.dataService.splitRiTransact(params).then(result => result.data);
    }

    getListGridColumns(lang, flag, riSetup) {
        // TODO: update unknown fields with correct data fields
        let columns = [ {
            "alignment":          'center',
            "dataField":          'configCreated',
            "caption":            lang.CONFIGURATION_CREATED,
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function ( data ) {
                let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'beginningSn',
            "allowEditing": false,
            "caption":      lang.SERIAL_NUMBER
        },
        {
            "name":         'qtySn',
            "alignment":    'center',
            "dataField":    'qtySn',
            "allowEditing": false,
            "caption":      lang.QUANTITY
        }, {
            "alignment":    'center',
            "dataField":    'lotCode',
            "allowEditing": flag,
            "caption":      lang.LOT_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'dateCode',
            "allowEditing": flag,
            "caption":      lang.DATE_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'heatCode',
            "allowEditing": flag,
            "caption":      lang.HEAT_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'traceCode',
            "allowEditing": flag,
            "caption":      lang.TRACE_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'shelfLifeExpire',
            "allowEditing": flag,
            "caption":      lang.SHELF_LIFE_EXPIRATION,
            "dataType":     'date'
        },
        {
            "alignment":    'center',
            "dataField":    'manufacturer',
            "allowEditing": false,
            "caption":      lang.MANUFACTURER
        },
        {
            "alignment":    'center',
            "dataField":    'manufacturerDesc',
            "allowEditing": false,
            "caption":      lang.MANUFACTURER_DESCRIPTION
        },
        {
            "alignment":    'center',
            "dataField":    'systemLot',
            "allowEditing": false,
            "caption":      lang.SYSTEM_LOT
        },
        {
            "alignment":    'center',
            "dataField":    'action',
            "allowEditing": false,
            "caption":      lang.DISPOSITION_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'supplierSn',
            "allowEditing": false,
            "caption":      lang.SUPPLIER_SERIAL_NUMBER
        },
        {
            "alignment":    'center',
            "dataField":    'ncnumber',
            "allowEditing": false,
            "caption":      lang.NC_NUMBER
        },
        {
            "alignment":    'center',
            "dataField":    'ncStatus',
            "allowEditing": false,
            "caption":      lang.STATUS
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrderNumber',
            "allowEditing": false,
            "caption":      lang.HOST_ORDER_NUMBER
        },
        {
            "alignment":    'center',
            "dataField":    'whoResp',
            "allowEditing": false,
            "caption":      lang.REVISED_BY
        },
        {
            "alignment":    'center',
            "dataField":    'dateTransact',
            "dataType":     'datetime',
            "allowEditing": false,
            "caption":      lang.DATE_TRANSACTED
        },
        {
            "alignment":    'center',
            "dataField":    'storedUid',
            "allowEditing": false,
            "caption":      lang.STORED_UID
        },
        {
            "alignment":    'center',
            "dataField":    'concatenatedUid',
            "allowEditing": false,
            "caption":      lang.CONCATENATED_UID
        },
        {
            "alignment":    'center',
            "dataField":    'uidConfirmed',
            "allowEditing": false,
            "caption":      lang.UID_CONFIRMED
        },
        {
            "alignment":    "center",
            "dataField":    "inventoryItemNumber",
            "allowEditing": false,
            "caption":      lang.INVENTORY_ITEM_NUMBER
        },
        {
            "alignment":    "center",
            "dataField":    "custom1",
            "allowEditing": !(riSetup.custom1Lock === null || riSetup.custom1Lock === 'T'),
            "caption":      riSetup.custom1Label || 'Custom 1'
        },
        {
            "alignment":    "center",
            "dataField":    "custom2",
            "allowEditing": !(riSetup.custom2Lock === null || riSetup.custom2Lock === 'T'),
            "caption":      riSetup.custom2Label || 'Custom 2'
        },
        {
            "alignment":    "center",
            "dataField":    "custom3",
            "allowEditing": !(riSetup.custom3Lock === null || riSetup.custom3Lock === 'T'),
            "caption":      riSetup.custom3Label || 'Custom 3'
        }
        ];
        return columns;
    }

    getFaiCompleteGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'qtySn',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            },
        ];
        return columns;
    }

    getTraceAssignedGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'qtySn',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
        ];
        return columns;
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    // BEGINNING OF CODE FOR GENERATING TRACEABLE CONFIGURATIONS

    getConfigurationPartRev ( params ) {
        return this.dataService.getConfigurationPartRev( params ).then ( data => data.data );
    }

    getTraceableBOMUpper ( params ) {
        return this.dataService.getTraceableBOMUpper( params ).then ( data => data.data );
    }

    getTccTop () {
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
                "isReadOnly":     true,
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

    getTccMiddle () {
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

    getTccBottom () {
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

    getBomPartRevListColumns ( lang ) {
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

    createTc ( params ) {
        return this.dataService.createTc( params ).then ( data => data.data );
    }

    // END OF CODE FOR GENERATING TRACEABLE CONFIGURATIONS

    static factory(dataService) {
        return new TraceableResultService(dataService);
    }
}

TraceableResultService.factory.$inject = [ 'dataService' ];
export default TraceableResultService;
