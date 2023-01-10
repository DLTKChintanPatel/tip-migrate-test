// LINT_TAG FF7C7E3C74016B312D91856BB959B5875A080C4C68A549158B6CDECBC92225DE
'use strict';

class TcmTransactionOutService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInventoryStatusByStatusType(params) {
        return this.dataService.getInventoryStatusByStatusType(params).then(result => result.data);
    }

    getAllocationStatusList(params) {
        return this.dataService.getAllocationStatusList(params).then(result => result.data);
    }

    getInventoryRecordForTransactionOut(params) {
        return this.dataService.getInventoryRecordForTransactionOut(params).then(result => result.data);
    }

    saveTcmTransactionOutRecord(params) {
        return this.dataService.saveTcmTransactionOutRecord(params).then(result => result.data);
    }

    getPnListByInventoryNumber(params) {
        return this.dataService.getPnListByInventoryNumber(params).then(result => result.data);
    }

    getWorkOrder(params) {
        return this.dataService.getWorkOrder(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TcmTransactionOutService(dataService);
    }

    getTcmFilteredWorkOrderBomGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "caption":            lang.TRACE_BY_LOT_CODE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByLotCode == 'T' || data.traceByLotCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySn',
                "caption":            lang.TRACE_BY_SN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceBySn == 'T' || data.traceBySn == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang.TRACE_BY_SHELF_LIFE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByShelfLife == 'T' || data.traceByShelfLife == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'requiredQty',
                "caption":   lang.REQUIRED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'designRev',
                "caption":   lang.DESIGN_REV
            },
            {
                "alignment": 'center',
                "dataField": 'findNumber',
                "caption":   lang.FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            }
        ];
        return columns;
    }

    getAvailableMaterialGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'wareHouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'row',
                "caption":   lang.ROW
            },
            {
                "alignment": 'center',
                "dataField": 'rack',
                "caption":   lang.RACK
            },
            {
                "alignment": 'center',
                "dataField": 'bin',
                "caption":   lang.BIN
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'task',
                "caption":   lang.TASK
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'expiration',
                "dataType":  'datetime',
                "caption":   lang.EXPIRATION
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planningGroup',
                "caption":   lang.PLANNING_GROUP
            }
        ];
        return columns;
    }
}

TcmTransactionOutService.factory.$inject = [ 'dataService' ];
export default TcmTransactionOutService;
