// LINT_TAG FA9F24930C1EBFE02E0FA9E94BF2A84EAE482D9F03FD2BFB418E546CECA13348
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsDataComponent from './workInstructionSpecificInstructionsData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import workInstructionSpecificInstructionsDataService from './workInstructionSpecificInstructionsData.svc';

import 'angular-ui-sortable';

let workInstructionSpecificInstructionsData = angular.module('workinstructionspecificinstructionsData', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionsdata', {
                //abstract: true,
                url: '/workinstructionspecificinstructions',
                template: '<workinstructionspecificinstructionsdata></workinstructionspecificinstructionsdata>'
            });
    })
.directive('workinstructionspecificinstructionsdata', workInstructionSpecificInstructionsDataComponent)
.factory('workinstructionspecificinstructionsdataservice', workInstructionSpecificInstructionsDataService.factory);
export default workInstructionSpecificInstructionsData;