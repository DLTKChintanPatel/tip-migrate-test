// LINT_TAG B944BCCF9A9F275F27BA098101E3D219B44852ECB971418DEF9826ED694F98FD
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
