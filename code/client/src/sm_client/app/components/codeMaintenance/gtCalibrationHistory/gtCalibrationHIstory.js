// LINT_TAG 62A33FFC2800F39AAF7150F1BBD1C34AC66D2D2D890294381BF43EEBD936B4F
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
