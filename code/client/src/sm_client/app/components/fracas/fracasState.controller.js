// LINT_TAG 6DEEC54BF15F9B56C2D15888B1B52CFCE9ECF5FCC1FE3D91A1D9B0F7A07001F6
'use strict';
import $log from 'hlog';
import FracasController from './fracas.controller';

class FracasStateController extends FracasController {
    constructor ( dataService, fracasDomain, fracasService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'fracas', dataService, fracasDomain, fracasService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "FracasStateController activate" );
        super.activate();
    }
}

export default FracasStateController;