// LINT_TAG AFC4F5D22857599B3E37870B8FA5303DF298B9E746440E553182CD1276158DDD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workInstructionSpecificInstructionsDataComponent from './workInstructionSpecificInstructionsData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workInstructionSpecificInstructionsDataService from './workInstructionSpecificInstructionsData.svc';
import DataSegmentFindForm  from './../../../common/dataSegmentFindForm/dataSegmentFindForm';

import 'angular-ui-sortable';
import 'angular-summernote/dist/angular-summernote';

let workInstructionSpecificInstructionsData = angular.module('workinstructionspecificinstructionsData', [
    'ui.router',
    'ui.bootstrap',
    'summernote',
    DataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionsdata', {
                //abstract: true,
                "url":      '/workinstructionspecificinstructions',
                "template": '<workinstructionspecificinstructionsdata></workinstructionspecificinstructionsdata>'
            });
    })
    .directive('workinstructionspecificinstructionsdata', workInstructionSpecificInstructionsDataComponent)
    .factory('workinstructionspecificinstructionsdataservice', workInstructionSpecificInstructionsDataService.factory);
export default workInstructionSpecificInstructionsData;