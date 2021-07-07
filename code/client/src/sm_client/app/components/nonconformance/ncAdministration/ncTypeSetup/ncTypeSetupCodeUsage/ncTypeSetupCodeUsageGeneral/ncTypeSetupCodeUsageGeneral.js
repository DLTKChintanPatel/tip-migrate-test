// LINT_TAG 762A8482A0C492DA481CDB2929DF91707BEFFD09A7F4480049D245CFCAEF0510
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCodeUsageGeneralComponent from './ncTypeSetupCodeUsageGeneral.component';
import ncTypeSetupCodeUsageGeneralService from './ncTypeSetupCodeUsageGeneral.svc';
import dispositionCodeFindForm from '../../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';

let nctypesetupcodeusagegeneral = angular.module( 'nctypesetupcodeusagegeneral', [
    'ui.router',
    'ui.bootstrap',
    dispositionCodeFindForm.name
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