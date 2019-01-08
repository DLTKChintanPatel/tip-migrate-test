// LINT_TAG 698BF12A2389893EC2F6225E7CA1A04C7421AE31A417F715EFCCB29208339714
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
// import riMasterRelationList from './riMasterRelationList/riMasterRelationList';
// import riMasterRelationIntegration from './riMasterRelationIntegration/riMasterRelationIntegration';
// import riMasterRelationCodeUsage from './riMasterRelationCodeUsage/riMasterRelationCodeUsage';
// import riMasterRelationCriteria from './riMasterRelationCriteria/riMasterRelationCriteria';
// import riMasterRelationDefault from './riMasterRelationDefault/riMasterRelationDefault';
// import riMasterRelationComments from './riMasterRelationComments/riMasterRelationComments';
// import riMasterRelationReportSetup from './riMasterRelationReportSetup/riMasterRelationReportSetup';
// import riMasterRelationValidation from './riMasterRelationValidation/riMasterRelationValidation';
// import riMasterRelationUiConfig from './riMasterRelationUiConfig/riMasterRelationUiConfig';
import riMasterRelationDomain from './riMasterRelation.domain';

import 'angular-ui-sortable';

let riMasterRelation = angular.module('app.rimasterrelation', [
    'ui.router',
    'ui.bootstrap',
    riMasterRelationQuery.name,
    // riMasterRelationList.name,
    // riMasterRelationIntegration.name,
    // riMasterRelationCodeUsage.name,
    // riMasterRelationCriteria.name,
    // riMasterRelationDefault.name,
    // riMasterRelationComments.name,
    // riMasterRelationReportSetup.name,
    // riMasterRelationValidation.name,
    // riMasterRelationUiConfig.name
    
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation', {
                // abstract: true,
                url: '/rimasterrelation',
                template: '<rimasterrelation></rimasterrelation>'
            });
    })
.directive('rimasterrelation', riMasterRelationComponent)
.factory('rimasterrelationdomain', riMasterRelationDomain.factory)
.factory('rimasterrelationservice', riMasterRelationService.factory);
export default riMasterRelation;