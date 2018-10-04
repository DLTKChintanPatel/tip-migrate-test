// LINT_TAG 4FF4625F96065B8DE60079633599954010B4603339C24D5EAFA262FDA091E760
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