'use strict';
import $log from 'hlog';

class CapabilityCodeService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCapabilities(request){
        return this.dataService.getCapabilities(request).then(result => result.data);
    }   

    createCapability(request){
        return this.dataService.createCapability(request).then(result => result.data);
    }

    updateCapability(request){
        return this.dataService.updateCapability(request).then(result => result.data);
    }

    deleteCapability(request){
        return this.dataService.deleteCapability(request).then(result => result.data);
    }

    reactivateCapability(request){
        return this.dataService.reactivateCapability(request).then(result => result.data);
    }
    
    static factory (dataService) {
        return new CapabilityCodeService(dataService);
    }
}

CapabilityCodeService.factory.$inject = ['dataService'];
export default CapabilityCodeService;

			
