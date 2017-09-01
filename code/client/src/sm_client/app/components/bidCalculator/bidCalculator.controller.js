'use strict';
import $log from 'hlog';
import GridController from '../grid/grid.controller';
import ComponentController from '../components.controller';

class BidCalculatorController extends ComponentController{
    constructor(dataService, bidCalculatorService, bidcalculatordomain, $state, $stateParams, $q, $scope){
        super('bidCalculator', dataService, $state, $q, $scope);
        this.domain = bidcalculatordomain;        
        this.dataService = dataService;   
        this.bidCalculatorService = bidCalculatorService;   
        this.vari = this.dataService.returnLanguage();        
        
        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridCanEdit = false;
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.bidCalculatorService.getGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        return gridConfig;   
    }
}

export default BidCalculatorController;
