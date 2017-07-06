'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caList', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        //This code sets the tabs active and inactive.  Move to a common routine or make a tab component.         
        $("#caDiscrepancy").removeClass("active");
        $("#caIdentification").removeClass("active");
        $("#caCauseCorrectiveAction").removeClass("active");
        $("#caFollowUp").removeClass("active");
        $("#caClosure").removeClass("active");
        $("#caList").addClass("active");

        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.caListGridConfig = this.listGetGridConfig();
        this.caListgridCanEdit = this.gridCanEdit;
    
}

  listGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);           
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        return gridConfig;   
    }

    loadListGrid(){      
    }

    CreateCA(path){
        this.location.path( path );   
    };
    
}

export default CaListController;
