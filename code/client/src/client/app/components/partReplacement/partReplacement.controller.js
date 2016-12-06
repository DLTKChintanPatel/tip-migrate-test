'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
const REST = new WeakMap();

class PartReplacementController extends ComponentController {
    constructor (dataService, $state, $stateParams, $q, PartReplacementService, $scope, $element){
        super('partreplacement', dataService, $state, $q, $scope);
        
        REST.set(this, dataService);   
        $log.info('PartReplacementService',PartReplacementService);
        this.$stateParams = $stateParams;
        this.name = 'partreplacement';
        this.self = this;
        this.uniqSnPn = false;
        this.partreplacementservice = PartReplacementService;                   
        super.activate();

        this.closePartReplacement  = () =>{
            $element.trigger('CLOSE_PART_REPLACEMENT', {});
        }

        this.activate();
     }   

activate() {
        let businessUnit = this.self.dataService.getUser().getUserData().businessUnit;
        let request = {
                        businessUnit: businessUnit    
                    };
        // this.partreplacementservice.getSnParameter(request).then(data => {
            this.dataService.getSnParameter(request).then(result => { 
            let data = result.data;
            console.log('snParameter ', data);
            if (data.uniqSnParameter) {
                if(data.uniqSnParameter == 'P'){
                    this.uniqSnPn = false;
                }else if(data.uniqSnParameter == 'S'){
                    this.uniqSnPn = true;
                }
            }
        });

        $("#ulSn").focus(); 
    };
}

export default PartReplacementController;
