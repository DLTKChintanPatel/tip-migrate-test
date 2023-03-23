// LINT_TAG AEFD0AE8D4257E1675CAA2851515A056BFCD308D7CB0D33604BFE5B42F253293
'use strict';

class ipMainSerialService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSerialColumn(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
    }

    getIpMaintenanceSerialColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mrpStatus',
                "caption":   lang.DISPOSITION_STATUS
            }
        ];
    }

    saveIpIdent(params) {
        return this.dataService.updateIpRecord(params).then(data => data.data);
    }

    static factory(dataService) {
        return new ipMainSerialService(dataService);
    }
}

ipMainSerialService.factory.$inject = [ 'dataService' ];

export default ipMainSerialService;
