// LINT_TAG EEDCCED6FA8BFFEB64B43F4086588295DE0EC43FA694D7AF6B90DB5278C7E41D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import standardClosureComponent from './standardClosure.component';
import 'angular-sanitize';
import standardClosureService from './standardClosure.svc';
import standardClosureQuery from './standardClosureQuery/standardClosureQuery';
import standardClosureList from './standardClosureList/standardClosureList';
import standardClosureFormView from './standardClosureFormView/standardClosureFormView';
import standardClosureDomain from './standardClosure.domain';

import 'angular-ui-sortable';

let standardClosure = angular.module('standardclosure', [
    'ui.router',
    'ui.bootstrap',
    standardClosureQuery.name,
    standardClosureList.name,
    standardClosureFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure', {
                abstract: false,
                url: '/standardclosure',
                template: '<standardclosure></standardclosure>'
            });
    })
.directive('standardclosure', standardClosureComponent)
.factory('standardclosuredomain', standardClosureDomain.factory)
.factory('standardclosureservice', standardClosureService.factory)
export default standardClosure;