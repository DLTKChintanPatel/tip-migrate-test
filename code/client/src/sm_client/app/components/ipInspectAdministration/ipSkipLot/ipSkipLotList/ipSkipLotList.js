// LINT_TAG 61BEC425F9A106262C52C553356A8F9EB44BCB2123E26F77F696A0666685A43F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import ipSkipLotListComponent from './ipSkipLotList.component';
import ipSkipLotListService from './ipSkipLotList.svc';

let ipSkipLotList = angular.module('ipSkipLotList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipskiplot.ipskiplotlist', {
                "url":      '/ipskiplotlist',
                "template": '<ipskiplotlist></ipskiplotlist>'
            });
    })
    .directive('ipskiplotlist', ipSkipLotListComponent)
    .factory('ipSkipLotListService', ipSkipLotListService.factory);

export default ipSkipLotList;
