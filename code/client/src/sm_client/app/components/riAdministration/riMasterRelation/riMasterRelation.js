// LINT_TAG 7C4BCE9A15D7FE5B219E301638232784DAF1AA3D5B96BD0C629FEB358B37E8C0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMasterRelationComponent from './riMasterRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riMasterRelationService from './riMasterRelation.svc';
import riMasterRelationQuery from './riMasterRelationQuery/riMasterRelationQuery';
import riMasterRelationList from './riMasterRelationList/riMasterRelationList';
import riMasterRelationSkipLot from './riMasterRelationSkipLot/riMasterRelationSkipLot';
import riMasterRelationFirstReceipt from './riMasterRelationFirstReceipt/riMasterRelationFirstReceipt';
import riMasterRelationSampling from './riMasterRelationSampling/riMasterRelationSampling';
import riMasterRelationDomain from './riMasterRelation.domain';

import 'angular-ui-sortable';

let riMasterRelation = angular.module('app.rimasterrelation', [
    'ui.router',
    'ui.bootstrap',
    riMasterRelationQuery.name,
    riMasterRelationList.name,
    riMasterRelationSkipLot.name,
    riMasterRelationFirstReceipt.name,
    riMasterRelationSampling.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation', {
                abstract: true,
                url: '/rimasterrelation',
                template: '<rimasterrelation></rimasterrelation>'
            });
    })
.directive('rimasterrelation', riMasterRelationComponent)
.factory('rimasterrelationdomain', riMasterRelationDomain.factory)
.factory('rimasterrelationservice', riMasterRelationService.factory);
export default riMasterRelation;