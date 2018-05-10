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

    getCapabilityCodeGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'statusCode',
                caption: lang.CAPABILITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'statusDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new CapabilityCodeService(dataService);
    }
}

CapabilityCodeService.factory.$inject = ['dataService'];
export default CapabilityCodeService;

			
