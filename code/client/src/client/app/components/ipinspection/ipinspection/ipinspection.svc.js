'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const APIURL = new WeakMap();
const REST = new WeakMap();

class IpListingService
{ //http://localhost:8080/TipQAWeb
  constructor ($http, restService) {
    HTTP.set(this, $http);
    REST.set(this,restService);
  }

  getIpInspectionListing (qryParms) {
    let url = REST.get(this).getUrl() + '/IPInspectionListing';
    $log.info('getIpInspectionListing(), accessing url: ' + url);
    return HTTP.get(this).put(url,
      {
        businessUnit: "DEM",
        masterBusinessUnit: "MBU",
        orderNum: "IP WO",
        operation: "SIMPLE IP",
        stepOrder: null,
        subStepOrder: null,
        serials: ["B15060107", "B15060108", "B15060109", "B15060110"],
        ipType: "DEFAULT",
        lotQty: null,
        location: null,
        factory: null,
        workCenter: null,
        drawingRev: null,
        releaseNum: null,
        warehouse: null,
        programCode: null,
        processCodes: null
      }).then(result => result.data);
  }

  static dataFactory ($http,restService) {
 //   $log.info( common.restService);
    return new IpListingService($http, restService);
  }
}

IpListingService.dataFactory.$inject = ['$http', 'restService'];

angular.module('IpListingService', [])
      .factory('IpListingService', IpListingService.dataFactory);

export default IpListingService;
