'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationToCommonRelationComponent from './operationToCommonRelation.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import operationToCommonRelationDomain from './operationToCommonRelation.domain';
import operationToCommonRelationService from './operationToCommonRelation.svc';
import operationToCommonQuery from './operationToCommonQuery/operationToCommonQuery';
import operationToCommonList from './operationToCommonList/operationToCommonList';
import operationToCommonCriteria from './operationToCommonCriteria/operationToCommonCriteria';

import 'angular-ui-sortable';

let operationToCommonRelation = angular.module('app.operationtocommonrelation', [
    'ui.router',
    'ui.bootstrap',
    operationToCommonQuery.name,
    operationToCommonList.name,
    operationToCommonCriteria.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationtocommonrelation', {
                abstract: true,
                url: '/operationtocommonrelation',
                template: '<operationtocommonrelation></operationtocommonrelation>'
            });
    })
.directive('operationtocommonrelation', operationToCommonRelationComponent)
.factory('operationtocommonrelationdomain', operationToCommonRelationDomain.factory)
.factory('operationtocommonrelationservice', operationToCommonRelationService.factory);
export default operationToCommonRelation;