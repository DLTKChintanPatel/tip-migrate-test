'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var zmf;

class ZoomMemoFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'ZoomMemoFormController', dataService, $state, $q, $scope );
        this.name = 'zoomMemoForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this;
        zmf = self;
    }

    setElement ( element ) {
        this.zoomElement = element;
        $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );
    }
}

export function openZoomMemoForm ( pageScope ) {
    $log.info( "openZoomMemoForm" );
    parentScope = pageScope;
    zmf.setElement( pageScope.zoomElement );
}

export default ZoomMemoFormController;