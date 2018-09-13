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
                //"abstract": true,
                "url":      '/processreporttyperelation',
                "template": '<nctypesetupprocessreporttyperelation></nctypesetupprocessreporttyperelation>'
            } );
    } )
    .directive( 'nctypesetupprocessreporttyperelation', ncTypeSetupProcessReportTypeRelationComponent )
    .factory( 'ncTypeSetupProcessReportTypeRelationService', ncTypeSetupProcessReportTypeRelationService.factory );
export default nctypesetupprocessreporttyperelation;