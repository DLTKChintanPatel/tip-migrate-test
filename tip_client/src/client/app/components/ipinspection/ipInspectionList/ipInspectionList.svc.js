'use strict';
import $log from '../../../../hiram-logger.js';

class IpInspectionListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getIpInspectionListing () {
    return this.dataService.getIpInspectionListing().then(result => result.data);
  }

  getIpInspectionListingColumnDefinitions(isSerailized){
      return [
          {
              alignment: "center",
              dataField: 'serialNum',
              caption: 'Serial Number',
              visible: isSerailized
          },{
              alignment: "center",
              dataField: 'ipsn',
              caption: 'Sequence Number'
          },{
              alignment: "center",
              dataField: 'ipsnStatus',
              caption: 'Status'
          },{
              alignment: "center",
              dataField: 'operationCode',
              caption: 'Operation Code'
          },{
              alignment: "center",
              dataField: 'stepOrder',
              caption: 'Operation'
          },{
              alignment: "center",
              dataField: 'stepOrderSub',
              caption: 'Sub Step Order'
          },{
              alignment: "center",
              dataField: 'dateInsp',
              caption: 'Date Started',
              dataType: 'string'
          },{
              alignment: "center",
              dataField: 'startedBy',
              caption: 'Started By'
          },{
              alignment: "center",
              dataField: 'dateCompleted',
              caption: 'Date Completed',
              dataType: 'string'
          },{
              alignment: "center",
              dataField: 'inspBy',
              caption: 'Inspected By'
          }
      ];
  }

  static factory (dataService) {
    return new IpInspectionListService(dataService);
  }
}

IpInspectionListService.factory.$inject = ['dataService'];
export default IpInspectionListService;
