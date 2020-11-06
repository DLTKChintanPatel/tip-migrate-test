// LINT_TAG 49996BB4914342118AA7484D4A4F288C68C996137C40253F2887C1EE8EAD34AF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ipSkipLotFormViewComponent from './ipSkipLotFormView.component';
import ipSkipLotFormViewService from './ipSkipLotFormView.svc';

let ipSkipLotFormView = angular.module('ipSkipLotFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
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
