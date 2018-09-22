// LINT_TAG CDD9CE4EED23CDE49A568BF39AA5118B7F4505622D0F3A194262FA40DD09AF53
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