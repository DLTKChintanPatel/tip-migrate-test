// LINT_TAG E9AB6CDD41D286D82317EC58A39E342E3D89A771925CC472F8CC0ABF0834D968
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCodeUsageGeneralComponent from './ncTypeSetupCodeUsageGeneral.component';
import ncTypeSetupCodeUsageGeneralService from './ncTypeSetupCodeUsageGeneral.svc';

let nctypesetupcodeusagegeneral = angular.module( 'nctypesetupcodeusagegeneral', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcodeusage.general', {
                //"abstract": true,
                "url":      '/general',
                "template": '<nctypesetupcodeusagegeneral></nctypesetupcodeusagegeneral>'
            } );
    } )
    .directive( 'nctypesetupcodeusagegeneral', ncTypeSetupCodeUsageGeneralComponent )
    .factory( 'ncTypeSetupCodeUsageGeneralService', ncTypeSetupCodeUsageGeneralService.factory );
export default nctypesetupcodeusagegeneral;