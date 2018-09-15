// LINT_TAG DF3141367916D9378D071432B04849A928A1C71DDD8C65D500502D7457E57EEA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import standardClosureComponent from './standardClosure.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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