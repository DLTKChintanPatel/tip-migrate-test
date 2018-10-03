// LINT_TAG 7132571E02AFA675A87D5D09BA0EE2A1AA6A54718E39476E29F3E04B7BE54BE7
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
                params: {
                    accessType: null,
                },
                template: '<standardclosure></standardclosure>'
            });
    })
.directive('standardclosure', standardClosureComponent)
.factory('standardclosuredomain', standardClosureDomain.factory)
.factory('standardclosureservice', standardClosureService.factory)
export default standardClosure;