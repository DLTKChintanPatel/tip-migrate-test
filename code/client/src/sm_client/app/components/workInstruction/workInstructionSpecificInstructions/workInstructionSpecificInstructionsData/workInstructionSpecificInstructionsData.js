// LINT_TAG D66596C57FE3D6A2D57CAF4160EB1482BD3EB19F765D0755F75F6477CC81B94F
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