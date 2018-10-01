// LINT_TAG 38E11A51A9B8255BAB83C4863F1927ED540E0F2077C9856D145E645191211C6E
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class ncTypeSetupCATypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupCATypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupCATypeRelation', dataService, nctypesetupdomain, ncTypeSetupCATypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCATypeRelationService = ncTypeSetupCATypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.ncTypeSetupCaTypeRelationGridContainer = this.enums.NC_TYPE_SETUP_CA_TYPE_RELATION_GRID_CONTAINER;
        this.ncTypeSetupCaTypeRelationGenericName = this.enums.NC_TYPE_SETUP_CA_TYPE_RELATION_GRID_GENERIC_NAME;
        this.ncTypeSetupCaTypeRelationGridConfig = this.getNcTypeSetupCaTypeRelationGridConfigs();
        this.ncTypeSetupCaTypeRelationGridData = [];

        this.getRelationList();
    }


    getNcTypeSetupCaTypeRelationGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupCATypeRelationService.getNcTypeSetupCaTypeRelationGridColumns( this.vari[0] );
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        return gridConfig;
    }
    
    getRelationList(){
        let params = {
            ncType: this.domain.originalNcType.typeCode,
            businessUnit: this.userData.businessUnit,
        }
        this.ncTypeSetupCATypeRelationService.getNcTypeCaRelation(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeSetupCaTypeRelationGridData = data.caRelation;
                }
            } );
    }

    newRelation(){

    }

    deleteRelation(){

    }

    saveRelation(){

    }

    cancelRelation(){

    }
}

export default ncTypeSetupCATypeRelationController;