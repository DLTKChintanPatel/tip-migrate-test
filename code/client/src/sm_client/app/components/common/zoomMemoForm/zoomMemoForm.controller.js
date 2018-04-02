'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var zmf;

class ZoomMemoFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        super('ZoomMemoFormController', dataService, $state, $q, $scope);
        this.name = 'zoomMemoForm';
        this.dataService = dataService
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        // this.lang = this.vari[0];
        let self = this;
        zmf = this;
    }

    setElement(element) {
        this.zoomElement = element;
    }
}

export function openZoomMemoForm(pageScope) {
    $log.info("openZoomMemoForm");
    parentScope = pageScope;
    zmf.setElement(pageScope.zoomElement);
    // zmf.lang = parentScope.vari[0];
    // woff.setup();
    // angular.element('#fwoQueryTab').trigger('click');
}

export default ZoomMemoFormController;