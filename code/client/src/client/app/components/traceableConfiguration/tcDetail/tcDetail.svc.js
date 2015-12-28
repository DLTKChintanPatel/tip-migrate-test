'use strict';
import $log from 'hlog';

class TcDetailService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

 getTcUpperLevelMemo(qryParms) {
     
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

   getTcDetailsColumns(lookups) {
        return [
                {
                    alignment: "center",
                    dataField:'ID',
                    visible:false
                },
                {
                    alignment: "center",
                    caption:'Serial Number',
                    cellTemplate: function (container, options) {
                        //$log.info("SerialNumber", [container, options]);
                        var data = options.data.SerialNumber;
                        //$log.info('SerialNumber', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'SerialNumber',
                    lookup: lookups.serialNumbers
                },
                {
                    alignment: "center",
                    caption:'Lot Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.LotCode;
                        //$log.info('lotCode', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'LotCode',
                    lookup: lookups.lotCodes
                },
                {
                    alignment: "center",
                    caption:'Heat Code',
                    cellTemplate: function (container, options) {
                        if(options.displayValue){
                            var data = options.data.HeatCode;
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'HeatCode',
                    lookup: lookups.heatCodes
                },
                {
                    alignment: "center",
                    caption:'Quantity',
                    cssClass: 'readonly',
                    dataField:'Quantity',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Part Number',
                    dataField:'PartNumber'
                },
                {
                    alignment: "center",
                    caption:'Description',
                    cssClass: 'readonly',
                    dataField:'Description',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Ref Designator',
                    cssClass: 'readonly',
                    dataField:'ReferenceDesignator',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Design Revision',
                    cssClass: 'readonly',
                    dataField:'DesignRevision',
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
