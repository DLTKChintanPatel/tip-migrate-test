// LINT_TAG BE79DF5CA47BA7004D6AB33D81924067AD98DBFA8EA3D2DB35BBD1ED1D2D3012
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
                template: '<standarddisposition></standarddisposition>'
            });
    })
.directive('standarddisposition', standardDispositionComponent)
.factory('standarddispositiondomain', standardDispositionDomain.factory)
.factory('standarddispositionservice', standardDispositionService.factory)
export default standardDisposition;