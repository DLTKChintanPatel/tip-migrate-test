'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeCalibrationComponent from './gtTypeCalibration.component';
// import gtTypeCalibrationService from "./gtTypeCalibrationService";
import gtTypeCalibrationService from './gtTypeCalibration.svc';

let gttypecalibration = angular.module( 'gttypecalibration', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypecalibration', {
                "url":'/calibration',
                "template": '<gttypecalibration></gttypecalibration>'
            } );
    } )
    .directive( 'gttypecalibration', gtTypeCalibrationComponent )
    .factory( 'gtTypeCalibrationService', gtTypeCalibrationService.factory );
export default gttypecalibration;