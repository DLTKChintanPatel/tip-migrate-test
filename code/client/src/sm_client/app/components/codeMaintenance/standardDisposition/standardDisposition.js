// LINT_TAG 68FDE60FBDF001877B92EBCFB2F2E1CD858BEE276C515943EAEF2F343A908947
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import standardDispositionComponent from './standardDisposition.component';
import 'angular-sanitize';
import standardDispositionService from './standardDisposition.svc';
import standardDispositionQuery from './standardDispositionQuery/standardDispositionQuery';
import standardDispositionList from './standardDispositionList/standardDispositionList';
import standardDispositionFormView from './standardDispositionFormView/standardDispositionFormView';
import standardDispositionDomain from './standardDisposition.domain';

import 'angular-ui-sortable';

let standardDisposition = angular.module('standarddisposition', [
    'ui.router',
    'ui.bootstrap',
    standardDispositionQuery.name,
    standardDispositionList.name,
    standardDispositionFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standarddisposition', {
                abstract: false,
                url: '/standarddisposition',
                params: {
                    accessType: null,
                },
                template: '<standarddisposition></standarddisposition>'
            });
    })
.directive('standarddisposition', standardDispositionComponent)
.factory('standarddispositiondomain', standardDispositionDomain.factory)
.factory('standarddispositionservice', standardDispositionService.factory)
export default standardDisposition;