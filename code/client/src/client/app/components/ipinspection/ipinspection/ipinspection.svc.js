'use strict';
import $log from 'hlog';

class IpListingService
{ //http://localhost:8080/TipQAWeb
  constructor (dataService) {
      this.dataService = dataService;
  }

  getIpInspectionListing () {
    return this.dataService.getIpInspectionListing().then(result => result.data);
  }

  getIpInspectionListingColumnDefinitions(){
      return [
          {
              alignment: "center",
              dataField: 'serialNum',
              caption: 'Serial Number'
          },{
              alignment: "center",
              dataField: 'ispn',
              caption: 'SequenceNumber'
          },{
              alignment: "center",
              dataField: 'ispnStatus',
              caption: 'Status'
          },{
              alignment: "center",
              dataField: 'operationCode',
              caption: 'Operation'
          },{
              alignment: "center",
              dataField: 'stepOrder',
              caption: 'StepOrder'
          },{
              alignment: "center",
              dataField: 'stepOrderSub',
              caption: 'SubStepOrder'
          },{
              alignment: "center",
              dataField: 'dateInsp',
              caption: 'Date Started',
              dataType: 'date'
          },{
              alignment: "center",
              dataField: 'startedBy',
              caption: 'Started By'
          },{
              alignment: "center",
              dataField: 'dateCompleted',
              caption: 'Date Completed',
              dataType: 'date'
          },{
              alignment: "center",
              dataField: 'inspBy',
              caption: 'Completed By'
          }
      ];
  }

  static dataFactory (dataService) {
    return new IpListingService(dataService);
  }
}

IpListingService.dataFactory.$inject = ['dataService'];

angular.module('IpListingService', [])
      .factory('IpListingService', IpListingService.dataFactory);

export default IpListingService;
