'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sfeWorkInstructionSpecificInstructionsComponent from './sfeWorkInstructionSpecificInstructions.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeWorkInstructionSpecificInstructionsService from './sfeWorkInstructionSpecificInstructions.svc';
import sfeWorkInstructionSpecificInstructionsList from './sfeWorkInstructionSpecificInstructionsList/sfeWorkInstructionSpecificInstructionsList';
import sfeWorkInstructionSpecificInstructionsData from './sfeWorkInstructionSpecificInstructionsData/sfeWorkInstructionSpecificInstructionsData';

import 'angular-ui-sortable';

let sfeWorkInstructionSpecificInstructions = angular.module('sfeworkinstructionspecificinstructions', [
    'ui.router',
    'ui.bootstrap',
    sfeWorkInstructionSpecificInstructionsList.name, sfeWorkInstructionSpecificInstructionsData.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificinstructions', {
                //abstract: true,
                url: '/sfeworkinstructionspecificinstructions',
                template: '<sfeworkinstructionspecificinstructions></sfeworkinstructionspecificinstructions>'
            });
    })
.directive('sfeworkinstructionspecificinstructions', sfeWorkInstructionSpecificInstructionsComponent)
.factory('sfeworkinstructionspecificinstructionsservice', sfeWorkInstructionSpecificInstructionsService.factory);
export default sfeWorkInstructionSpecificInstructions;