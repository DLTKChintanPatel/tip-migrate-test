'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const APIURL = new WeakMap();

class IpListingService
{ //http://localhost:8080/TipQAWeb
  constructor ($http, baseUrl) {
    HTTP.set(this, $http);
    APIURL.set(this, baseUrl);
  }

  getIpInspectionListing (qryParms) {
    let url = APIURL.get(this) + '/IPInspectionListing';
    $log.info('getIpInspectionListing(), accessing url: ' + url);
    $log.info('getIpInspectionListing(), user object: ' + JSON.stringify(user));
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

  static dataFactory ($http) {
    return new IpListingService($http, 'http://localhost:8080/TipQAWeb');
  }
}

IpListingService.dataFactory.$inject = ['$http'];

angular.module('IpListingService', [])
  .factory('IpListingService', IpListingService.dataFactory);

export default IpListingService;
