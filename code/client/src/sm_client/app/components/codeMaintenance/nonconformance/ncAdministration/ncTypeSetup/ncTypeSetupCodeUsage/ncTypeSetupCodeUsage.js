// LINT_TAG F33AC770EE08B45B23F0758A53A4617EEF13830B126FC22075B53999BC94BF56
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCodeUsageComponent from './ncTypeSetupCodeUsage.component';
import ncTypeSetupCodeUsageForce from './ncTypeSetupCodeUsageForce/ncTypeSetupCodeUsageForce';
import ncTypeSetupCodeUsageGeneral from './ncTypeSetupCodeUsageGeneral/ncTypeSetupCodeUsageGeneral';

let nctypesetupcodeusage = angular.module( 'nctypesetupcodeusage', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupCodeUsageForce.name,
    ncTypeSetupCodeUsageGeneral.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcodeusage', {
                "abstract": true,
                "url":      '/nctypesetup/nctypesetupcodeusage',
                "template": '<nctypesetupcodeusage></nctypesetupcodeusage>'
            } );
    } )
    .directive( 'nctypesetupcodeusage', ncTypeSetupCodeUsageComponent )
export default nctypesetupcodeusage;