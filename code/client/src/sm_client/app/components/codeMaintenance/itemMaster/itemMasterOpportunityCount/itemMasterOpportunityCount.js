// LINT_TAG 3C7AEA5CCCE60C1F90D9CB07A7E499D805BEAFA298A40323E1E44FCE1D78F97F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterOpportunityCountComponent from './itemMasterOpportunityCount.component';
import itemMasterOpportunityCountService from './itemMasterOpportunityCount.svc';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import operationCodeFindForm from '../../../common/operationFindForm/operationFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';


let itemMasterOpportunityCount = angular.module('itemMasterOpportunityCount', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform','loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasteropportunitycount', {
                url: '/itemmasteropportunitycount',
                template: '<itemmasteropportunitycount></itemmasteropportunitycount>',
            });
    })
.directive('itemmasteropportunitycount', itemMasterOpportunityCountComponent)
.factory('itemMasterOpportunityCountService', itemMasterOpportunityCountService.factory);

export default itemMasterOpportunityCount;