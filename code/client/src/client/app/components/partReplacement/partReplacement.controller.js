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
        this.partreplacementservice = PartReplacementService;                   
        super.activate();

        this.closePartReplacement  = () =>{
            $element.trigger('CLOSE_PART_REPLACEMENT', {});
        }
     }   
}

export default PartReplacementController;
