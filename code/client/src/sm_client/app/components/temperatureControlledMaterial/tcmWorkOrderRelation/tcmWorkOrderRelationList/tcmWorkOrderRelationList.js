'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import tcmWorkOrderRelationListComponent from './tcmWorkOrderRelationList.component';
import TcmWorkOrderRelationListService from './tcmWorkOrderRelationList.svc';

let tcmWorkOrderRelationList = angular.module('tcmWorkOrderRelationList', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmworkorderrelation.tcmworkorderrelationlist', {
                url: '/tcmworkorderrelationlist',
                abstract: false,
                template: '<tcmworkorderrelationlist></tcmworkorderrelationlist>'
            });
    })
    .directive('tcmworkorderrelationlist', tcmWorkOrderRelationListComponent)
    .factory('tcmWorkOrderRelationListService', TcmWorkOrderRelationListService.factory)

export default tcmWorkOrderRelationList;