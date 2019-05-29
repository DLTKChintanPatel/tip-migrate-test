// LINT_TAG E54CA8D452969ED36B69F01A4C135992F592122285EF337A99659723B5B3141C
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