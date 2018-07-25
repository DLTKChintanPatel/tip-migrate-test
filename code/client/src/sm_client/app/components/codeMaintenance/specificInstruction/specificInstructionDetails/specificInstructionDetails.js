'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import specificInstructionDetailsComponent from './specificInstructionDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import specificInstructionDetailsService from './specificInstructionDetails.svc'

let specificInstructionDetails = angular.module('specificinstructiondetails', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.specificinstruction.specificinstructiondetails', {
            url: '/specificinstructiondetails',
            template: '<specificinstructiondetails></specificinstructiondetails>'
        });
})
.directive('specificinstructiondetails', specificInstructionDetailsComponent)
.factory('specificInstructionDetailsService', specificInstructionDetailsService.factory);

export default specificInstructionDetails;
