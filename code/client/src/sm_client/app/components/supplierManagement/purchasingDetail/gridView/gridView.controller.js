'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';

class GridViewController extends PurchasingDetailController{
    constructor(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(gridViewService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.gridViewService = gridViewService;   
        this.vari = this.dataService.returnLanguage();    
        
        this.routeCode = "";
        this.inspectionRequired = null;
        
        $log.info('gridViewService', gridViewService); 

        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });                             
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.gridViewService.getGridViewGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.getItemSpecificRemarks(rowIdentifier);
        }
        return gridConfig;   
    }

    massUpdatePopup(){
        angular.element('#massUpdate').modal('show');
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default GridViewController;
