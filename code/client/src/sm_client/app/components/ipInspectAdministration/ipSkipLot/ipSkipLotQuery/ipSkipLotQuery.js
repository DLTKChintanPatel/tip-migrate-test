// LINT_TAG DE559658F95A3E6B491A88AE90987AE642DCC77F860463692A26C353F1C1E434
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
