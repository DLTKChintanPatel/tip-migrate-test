// LINT_TAG CBF50FE3295E64B6198337C50B59BCF18EA223F87CAFC789F35E7E62FCC8C969
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCodeUsageForceComponent from './ncTypeSetupCodeUsageForce.component';
import ncTypeSetupCodeUsageForceService from './ncTypeSetupCodeUsageForce.svc';

let nctypesetupcodeusageforce = angular.module( 'nctypesetupcodeusageforce', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcodeusage.force', {
                //"abstract": true,
                "url":      '/force',
                "template": '<nctypesetupcodeusageforce></nctypesetupcodeusageforce>'
            } );
    } )
    .directive( 'nctypesetupcodeusageforce', ncTypeSetupCodeUsageForceComponent )
    .factory( 'ncTypeSetupCodeUsageForceService', ncTypeSetupCodeUsageForceService.factory );
export default nctypesetupcodeusageforce;