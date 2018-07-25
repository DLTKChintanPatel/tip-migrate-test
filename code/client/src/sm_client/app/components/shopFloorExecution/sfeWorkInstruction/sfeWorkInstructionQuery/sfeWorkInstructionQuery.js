'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionQueryComponent from './sfeWorkInstructionQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionQueryService from './sfeWorkInstructionQuery.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionQuery = angular.module('sfeworkinstructionquery', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionquery', {
                //abstract: true,
                url: '/sfeworkinstructionquery',
                template: '<sfeworkinstructionquery></sfeworkinstructionquery>'
            });
    })
.directive('sfeworkinstructionquery', sfeWorkInstructionQueryComponent)
.factory('sfeworkinstructionqueryservice', sfeWorkInstructionQueryService.factory);
export default sfeWorkInstructionQuery;