// LINT_TAG 1F438349D7B54989D99E1D431A82AA70C24343DB6C88E7430D34C504C295DB4C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupProcessReportTypeRelationComponent from './ncTypeSetupProcessReportTypeRelation.component';
import ncTypeSetupProcessReportTypeRelationService from './ncTypeSetupProcessReportTypeRelation.svc';

let nctypesetupprocessreporttyperelation = angular.module( 'nctypesetupprocessreporttyperelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupprocessreporttyperelation', {
                "url":      '/processreporttyperelation',
                "template": '<nctypesetupprocessreporttyperelation></nctypesetupprocessreporttyperelation>'
            } );
    } )
    .directive( 'nctypesetupprocessreporttyperelation', ncTypeSetupProcessReportTypeRelationComponent )
    .factory( 'ncTypeSetupProcessReportTypeRelationService', ncTypeSetupProcessReportTypeRelationService.factory );
export default nctypesetupprocessreporttyperelation;