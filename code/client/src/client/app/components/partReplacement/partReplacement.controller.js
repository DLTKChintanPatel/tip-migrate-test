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
        this.dataService = dataService;
        this.name = 'partreplacement';
        this.partreplacementservice = PartReplacementService;     
        this.navFromPartReplacement = false;   
        this.$state = $state;            
        

        this.closePartReplacement  = () =>{
            $element.trigger('CLOSE_PART_REPLACEMENT', {});
        }
     } 

     navToTCDetailConfig (){
         this.navFromPartReplacement = true;
         let params = [{
             navFromPartReplacement :this.navFromPartReplacement,
             partNumber: "JMW_PART_SN",
             serialNumber: "J1075",
             businessUnit: this.dataService.getUser().getUserData().businessUnit
         }];
         this.$state.go("app.traceableconfiguration.tcdetailconfiguration",{data: params});
     }
}

export default PartReplacementController;
