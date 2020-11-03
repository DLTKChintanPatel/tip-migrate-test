// LINT_TAG 1C0E440F9774AD547616A45CA909792275F667380F04C88192E5AF2EC41635D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ipSkipLotFormViewComponent from './ipSkipLotFormView.component';
import ipSkipLotFormViewService from './ipSkipLotFormView.svc';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import OperationCodeFindForm from '../../../common/operationFindForm/operationFindForm';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';

let ipSkipLotFormView = angular.module('ipSkipLotFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    PartNumberFindForm.name,
    OperationCodeFindForm.name,
    PartGroupFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipskiplot.ipskiplotformview', {
                "url":      '/ipskiplotformview',
                "template": '<ipskiplotformview></ipskiplotformview>'
            });
    })
    .directive('ipskiplotformview', ipSkipLotFormViewComponent)
    .factory('ipSkipLotFormViewService', ipSkipLotFormViewService.factory);

export default ipSkipLotFormView;
