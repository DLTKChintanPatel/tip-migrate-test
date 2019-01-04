// LINT_TAG 941A7757BEF61A900248CE42610A003BB61FA9DC1047CBBE91AD6CF80FD012D9
'use strict';

class TraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    splitRiTransact(params) {
        return this.dataService.splitRiTransact(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.CONFIGURATION_CREATED
            },
            {
                alignment: 'center',
                dataField: 'beginningSn',
                caption: lang.SERIAL_NUMBER
            },
            {
                name: 'qtySn',
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },{
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpire',
                caption: lang.SHELF_LIFE_EXPIRATION,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.shelfLifeExpire) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'manufacturerDesc',
                caption: lang.MANUFACTURER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'systemLot',
                caption: lang.SYSTEM_LOT
            },
            {
                alignment: 'center',
                dataField: 'action',
                caption: lang.DISPOSITION_CODE
            },
            {
                alignment: 'center',
                dataField: 'supplierSn',
                caption: lang.SUPPLIER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'riNcsn',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateTransact',
                caption: lang.DATE_TRANSACTED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dateTransact) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'storedUid',
                caption: lang.STORED_UID
            },
            {
                alignment: 'center',
                dataField: 'concatenatedUid',
                caption: lang.CONCATENATED_UID
            },
            {
                alignment: 'center',
                dataField: 'uidConfirmed',
                caption: lang.UID_CONFIRMED
            },
        ];
        return columns;
    }

    getFaiCompleteGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            },{
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE
            },
            {
                alignment: 'center',
                dataField: 'storedUid',
                caption: lang.STORED_UID
            },
            {
                alignment: 'center',
                dataField: 'concatenatedUid',
                caption: lang.CONCATENATED_UID
            },
        ];
        return columns;
    }

    getTraceAssignedGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE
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
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new TraceableResultService(dataService);
    }
}

TraceableResultService.factory.$inject = ['dataService'];
export default TraceableResultService;
