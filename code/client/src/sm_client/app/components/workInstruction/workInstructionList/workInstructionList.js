// LINT_TAG F0068C74A36A8184EBFD58808F786A2F97F11124128626370D478B55A470CC43
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionListComponent from './workInstructionList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionListService from './workInstructionList.svc';

import 'angular-ui-sortable';

let workInstructionList = angular.module('workinstructionlist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionlist', {
                //abstract: true,
                url: '/workinstructionlist',
                template: '<workinstructionlist></workinstructionlist>'
            });
    })
.directive('workinstructionlist', workInstructionListComponent)
.factory('workinstructionlistservice', workInstructionListService.factory);
export default workInstructionList;