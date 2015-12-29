'use strict';
import $log from 'hlog';

class TcDetailService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 getTcMemo(qryParms) {
        return this.dataService.getIpInspectionDetailsMemo(qryParms).then(result => result.data);
 }
    
  getTcDetail (data) {
      let queryData = this.dataService.getUser().getUserData();
      queryData.serialNumber = data.ulSerialNumber;
      queryData.partNumber = data.ulPartNumber;
      queryData.workOrder = data.orderNum;
      queryData.traceBySerialNumber = 'F';
        $log.info('getTcDetail()', queryData);
   return this.dataService.getTcDetail(queryData).then(result => result.data);
  }

  getTcDropdownListsByRow(qryParms){
      $log.info('getTcDropdownListsByRow()', qryParms);
        return this.dataService.getTcDetailDropdowns(qryParms).then(result => result.data);      
  }

   getTcDetailsColumns(lookups) {
        return [
                {
                    alignment: "center",
                    caption:'Serial Number',
                    cellTemplate: function (container, options) {
                        //$log.info("SerialNumber", [container, options]);
                        var data = options.data.traceBySerialNumber;
                        $log.info('SerialNumber', options.data);
                        if (data == 'T' ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'llSerialNumber',
                    lookup: lookups.serialNumbers
                },
                {
                    alignment: "center",
                    caption:'Lot Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.traceByLotCode ;
                        if (data == 'T') {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'lotCode',
                    lookup: lookups.lotCode
                },
                {
                    alignment: "center",
                    caption:'Heat Code',
                    cellTemplate: function (container, options) {
                            var data = options.data.traceByHeatCode;
                        if(data == 'T'){
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'heatCode',
                    lookup: lookups.heatCodes
                },
                {
                    alignment: "center",
                    caption:'Quantity',
                    cssClass: 'readonly',
                    dataField:'llQuantity',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Part Number',
                    dataField:'llPartNumber'
                },
                {
                    alignment: "center",
                    caption:'Description',
                    cssClass: 'readonly',
                    dataField:'llPartDesc',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Ref Designator',
                    cssClass: 'readonly',
                    dataField:'llRefDesignator',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Design Revision',
                    cssClass: 'readonly',
                    dataField:'llDesignRevision',
                    allowEditing: false
                }
            ];
    }
    
  static factory (dataService) {
    return new TcDetailService(dataService);
  }
}

TcDetailService.factory.$inject = ['dataService'];
export default TcDetailService;
