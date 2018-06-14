'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureDmController extends TcManageIndentureController {
    constructor (tcManageIndentureDmService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super(tcManageIndentureDmService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout );
        
        this.tcManageIndentureDmService = tcManageIndentureDmService; 

        this.tcDmListGridContainer = "tcDmListGridContainer";
        this.tcDmListGridConfig = this.getDmListGridConfig(this.vari);
        this.traceableConfigDmList = [];

    }

    getDmListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcDmListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        gridConfig.onContentReady = ( e ) => {
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getTcDmListGridColumns(){
       
    }

}

export default TcManageIndentureDmController;
