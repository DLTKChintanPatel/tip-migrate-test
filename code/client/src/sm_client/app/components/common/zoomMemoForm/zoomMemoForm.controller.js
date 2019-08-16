// LINT_TAG FC33B242FB093421AF332FEF32B89EB84BC36A57BF51BF13EA5503682DCE1FB3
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

    setElement ( element, header ) {
        this.zoomElement = element;
        this.header = header;
        $log.info( this.zoomElement.dataSource[this.zoomElement.bindValue] );
    }
}

export function openZoomMemoForm ( pageScope, header ) {
    $log.info( "openZoomMemoForm" );
    parentScope = pageScope;
    zmf.setElement( pageScope.zoomElement, header );
}

export default ZoomMemoFormController;