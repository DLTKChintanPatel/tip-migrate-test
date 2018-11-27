// LINT_TAG 2685E24AE4A84897068D8CCEF88BF7F70F90C353639662EC5CF780E6919127E8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationComponent from './ncTypeSetupActivation.component';
import ncTypeSetupActivationGeneral from './ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral';
import ncTypeSetupActivationAutoAssign from './ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign';

let nctypesetupactivation = angular.module( 'nctypesetupactivation', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupActivationGeneral.name,
    ncTypeSetupActivationAutoAssign.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation', {
                "abstract": true,
                "url":      '/nctypesetup/nctypesetupactivation',
                "template": '<nctypesetupactivation></nctypesetupactivation>'
            } );
    } )
    .directive( 'nctypesetupactivation', ncTypeSetupActivationComponent )
export default nctypesetupactivation;