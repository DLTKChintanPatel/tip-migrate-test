// LINT_TAG 1D8761234529E3B2A6F624EA8BEDF5C679E75CEE36475C5B026BF3F52E0D614E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsListComponent from './workInstructionSpecificInstructionsList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionSpecificInstructionsListService from './workInstructionSpecificInstructionsList.svc';

import 'angular-ui-sortable';

let workInstructionSpecificInstructionsList = angular.module('workinstructionspecificinstructionslist', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist', {
                //abstract: true,
                url: '/workinstructionspecificinstructions',
                template: '<workinstructionspecificinstructionslist></workinstructionspecificinstructionslist>'
            });
    })
.directive('workinstructionspecificinstructionslist', workInstructionSpecificInstructionsListComponent)
.factory('workinstructionspecificinstructionslistservice', workInstructionSpecificInstructionsListService.factory);
export default workInstructionSpecificInstructionsList;