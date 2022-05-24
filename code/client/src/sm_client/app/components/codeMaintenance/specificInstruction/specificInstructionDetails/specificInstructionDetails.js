// LINT_TAG 86BC92EAAFCE5FC32FE79D48C40748DF438B7AD49429541B3ADD6A7295A69F8E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionDetailsComponent from './specificInstructionDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import specificInstructionDetailsService from './specificInstructionDetails.svc';
import DataSegmentFindForm  from './../../../common/dataSegmentFindForm/dataSegmentFindForm';
import 'angular-summernote/dist/angular-summernote';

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
