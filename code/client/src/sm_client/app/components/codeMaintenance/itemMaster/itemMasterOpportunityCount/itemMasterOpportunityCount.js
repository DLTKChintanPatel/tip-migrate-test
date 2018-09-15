// LINT_TAG 2A0B0615262588342EBC2A4952A5C79B1A88A65E609639877DB78F33C121F3F1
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


let itemMasterOpportunityCount = angular.module('itemMasterOpportunityCount', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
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