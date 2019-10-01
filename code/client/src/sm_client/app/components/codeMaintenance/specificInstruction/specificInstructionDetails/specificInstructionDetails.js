// LINT_TAG D483EB9A48A856E10E7CCB5EF600DE98F612CDA7D77F1328A7E038FBF9A7E279
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionDetailsComponent from './specificInstructionDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificInstructionDetailsService from './specificInstructionDetails.svc';
import DataSegmentFindForm  from './../../../common/dataSegmentFindForm/dataSegmentFindForm';
import 'angular-summernote';

let specificInstructionDetails = angular.module('specificinstructiondetails', [
    'ui.router', 'dx', 'ngSanitize', 'ui.sortable', 'summernote', DataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.specificinstruction.specificinstructiondetails', {
                "url":      '/specificinstructiondetails',
                "template": '<specificinstructiondetails></specificinstructiondetails>',
                "params":   {
                    "invokeCreateNew": false,
                    "initialValues":   null
                }
            });
    })
    .directive('specificinstructiondetails', specificInstructionDetailsComponent)
    .factory('specificInstructionDetailsService', specificInstructionDetailsService.factory);

export default specificInstructionDetails;
