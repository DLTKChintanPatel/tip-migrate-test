'use strict';
import $log from 'hlog';

class sfeTestInspectNcCreateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    createNcFromSi(request) {
        return this.dataService.saveNcIdentification(request).then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                caption: 'Serial Number',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'componentSerial'
                // sortIndex: 0
                // sortOrder: "asc"
                // visible: this.isSerialized               
            }, 
            // {
            //     caption: 'Criteria Code',
            //     allowEditing: false,
            //     cssClass: 'readonly',
            //     alignment: "center",
            //     dataField: 'critCode',
            //     sortIndex: 1,
            //     sortOrder: "asc"
            // },
            //  {
            //     caption: 'Description',
            //     allowEditing: false,
            //     cssClass: 'readonly',
            //     alignment: "center",
            //     dataField: 'critDesc'
            // },
             {
                caption: 'Quantity',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'failQty'
            }, {
                caption: 'Defect Code',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'defectCode'
            }
         
       ];
       return columns;
   }

   getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    static factory(dataService) {
        return new sfeTestInspectNcCreateService(dataService);
    }
}

sfeTestInspectNcCreateService.factory.$inject = ['dataService'];
export default sfeTestInspectNcCreateService;
