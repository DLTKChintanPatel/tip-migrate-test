// LINT_TAG 8D691B68755AA92609E769812C8A1A410931D1E8AF1D3CB8C03A1EE42B1404C4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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