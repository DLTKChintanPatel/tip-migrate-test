'use strict'
import $log from 'src/client/hiram-logger.js';

// const HTTP = new WeakMap();
// const REST = new WeakMap();

class WOStatusService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
	// constructor($http, restService){
	// 	HTTP.set(this, $http);
	// 	REST.set(this, restService);
	// }
	
	getWOStatus(viewAll){
        return this.dataService.getWOStatus(viewAll).then(result => result.data);
		// let url = REST.get(this).getUrl() + '/getWOStatus';
		// return HTTP.get(this).put(url,queryData).then(result => result.data);
	}

    static factory(dataService) {
        return new WOStatusService(dataService);
    }	
	// static dataFactory ($http,restService) {
    //     $log.info( 'datafactory');
    //     return new WOStatusService($http, restService);
    // }
}
WOStatusService.factory.$inject = ['dataService'];
//WOStatusService.dataFactory.$inject = ['$http', 'restService'];

// angular.module('WOStatusService', [])
// 		.factory('WOStatusService', WOStatusService.dataFactory);
		
export default WOStatusService;