'use strict';
import $log from 'hlog';

class ncIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveNcIdentification(request) {
        return this.dataService.saveNcIdentification(request).then(result => result.data);
    }

    reassignNc(request){
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    validatePO(params) {
        return this.dataService.validatePO(params).then(result => result.data);
    }

    getTraceBySerialGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                allowEditing: false
            }
        ];
        return columns;
    }

    getTraceByLotGridColumns(lang,isTraceBySerial){
        let columns = [
          
            {
                alignment: 'center',
                dataField: 'serialNumber',
                caption: lang.SERIAL_NUMBER,
                visible: isTraceBySerial,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE,
                allowEditing: true
            },
            {            
                alignment: 'center',
                dataField: 'quantity',
                caption: lang.QUANTITY,
                validationRules: [{ type: "required", message: 'Quantity can not be empty'  }],
                dataType: 'number',
                allowEditing: !isTraceBySerial
            }, 
        ];
        return columns;
    }

    static factory(dataService) {
        return new ncIdentificationService(dataService);
    }
}

ncIdentificationService.factory.$inject = ['dataService'];
export default ncIdentificationService;
