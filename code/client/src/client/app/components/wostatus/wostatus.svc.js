'use strict'
import $log from 'hlog';

const HTTP = new WeakMap();
const REST = new WeakMap();

class WOStatusService
{
	constructor($http, restService){
		HTTP.set(this, $http);
		REST.set(this, restService);
	}
	
	getWOStatus(queryData){
		let url = REST.get(this).getUrl() + '/getWOStatus';
		return HTTP.get(this).put(url,
            queryData
		// {
		// 	businessUnit: "DEM",
      	// 	masterBusinessUnit: "MBU",
      	// 	orderNum: "IP WO",
      	// 	operation: operation,
      	// 	stepOrder: 20,
      	// 	subStepOrder: 1,
      	// 	serials:[     
		// 		'B15060107',
		// 		'B15060108',
		// 		'B15060109',
		// 		'B15060110' 
		// 	  ],
		// 	ncType:'PD',
      	// 	ipType: "DEFAULT",
		// 	partNum: 'SN'
		// }
		).then(result => result.data);
	}
	
	static dataFactory ($http,restService) {
        $log.info( 'datafactory');
        return new WOStatusService($http, restService);
    }
}
WOStatusService.dataFactory.$inject = ['$http', 'restService'];

angular.module('WOStatusService', [])
		.factory('WOStatusService', WOStatusService.dataFactory);
		
export default WOStatusService;