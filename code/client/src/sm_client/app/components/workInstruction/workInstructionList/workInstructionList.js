// LINT_TAG 2086D73DEDAF7381826AD9CE65D4AD9D0E6A5A8818023A24BDB051AF9546078E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionListComponent from './workInstructionList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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