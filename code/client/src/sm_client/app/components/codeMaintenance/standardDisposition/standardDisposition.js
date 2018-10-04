// LINT_TAG 6BC26C325DA6821B4966B09B12526CB581FCB71D7077B14E62540C335A95FE1D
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