// LINT_TAG 5F9A6B48C22750C25227A67B76E101C97F2F06D9BFDCCDEBFDA39E687E8AECE4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCalibrationHistoryComponent from './gtCalibrationHistory.component';
import gtCalibrationHistoryService from './gtCalibrationHistory.svc';

let gtCalibrationHistory = angular.module( 'app.gtcalibrationhistory', [
    'ui.router',
    'ui.bootstrap'
])
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtcalibrationhistory', {
                //"abstract": true,
                "url":      '/gtcalibrationhistory',
                "template": '<gtcalibrationhistory></gtcalibrationhistory>'
            } );
    } )
    .directive( 'gtcalibrationhistory', gtCalibrationHistoryComponent )
    .factory( 'gtcalibrationhistoryservice', gtCalibrationHistoryService.factory );
export default gtCalibrationHistory;
