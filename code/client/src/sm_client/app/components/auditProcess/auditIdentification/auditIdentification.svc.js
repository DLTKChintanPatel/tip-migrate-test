'use strict';
import $log from 'hlog';

class AuditIdentificationService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

    getAuditIdentificationData(request) {
        return this.dataService.getAuditIdentificationData(request).then(result => result.data);
    }

    getProcessCodeListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: 'Process Code'
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: 'Description'
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: 'Date Revised'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            }
        ];
        return columns;
    }

    getCommodityCodeListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: 'Commodity Code'
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: 'Description'
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: 'Date Revised'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            }
        ];
        return columns;
    }

    getPartGroupListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: 'Part Group'
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: 'Description'
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: 'Date Revised'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            }
        ];
        return columns;
    }

    getPartNumberListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: 'Part Number'
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: 'Description'
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: 'Date Revised'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            }
        ];
        return columns;
    }
    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = ['dataService'];
export default AuditIdentificationService;
