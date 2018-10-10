// LINT_TAG DA579ABF0B025B9AA0639F838FB55FA442892961C79EE62E1C58F5C4199CA4DF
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