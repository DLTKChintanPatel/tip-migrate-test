// LINT_TAG 8BDC3435FD3664C2EBED1878331470F0857ED4AFD929F9966F65FBCDE1AA17A1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ipSkipLotQueryComponent from './ipSkipLotQuery.component';
import ipSkipLotQueryService from './ipSkipLotQuery.svc';

let ipSkipLotQuery = angular.module('ipSkipLotQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipskiplot.ipskiplotquery', {
                "url":      '/ipskiplotquery',
                "template": '<ipskiplotquery></ipskiplotquery>'
            });
    })
    .directive('ipskiplotquery', ipSkipLotQueryComponent)
    .factory('ipSkipLotQueryService', ipSkipLotQueryService.factory);

export default ipSkipLotQuery;
