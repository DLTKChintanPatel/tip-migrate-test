'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionListComponent from './sfeWorkInstructionList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionListService from './sfeWorkInstructionList.svc';

import 'angular-ui-sortable';

let sfeWorkInstructionList = angular.module('sfeworkinstructionlist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionlist', {
                //abstract: true,
                url: '/sfeworkinstructionlist',
                template: '<sfeworkinstructionlist></sfeworkinstructionlist>'
            });
    })
.directive('sfeworkinstructionlist', sfeWorkInstructionListComponent)
.factory('sfeworkinstructionlistservice', sfeWorkInstructionListService.factory);
export default sfeWorkInstructionList;