'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCalibrationService from '../../../gtMaster/gtMasterCalibration/gtMasterCalibration.svc';
import controller from '../../../gtMaster/gtMasterCalibration/gtMasterCalibration.controller';
import template from '../../../gtMaster/gtMasterCalibration/gtMasterCalibration.html-modified.js';

let gtTypeUiConfigGtMasterCalibrationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let gttypeuiconfigcalibration = angular.module( 'gttypeuiconfigcalibration', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig.calibration', {
                //"abstract": true,
                "url":      '/calibration',
                "template": '<gttypeuiconfigcalibration></gttypeuiconfigcalibration>'
            } );
    } )
    .directive( 'gttypeuiconfigcalibration', gtTypeUiConfigGtMasterCalibrationComponent )
    .factory( 'gtCalibrationService', gtCalibrationService.factory );
export default gttypeuiconfigcalibration;