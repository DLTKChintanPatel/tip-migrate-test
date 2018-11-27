// LINT_TAG D1B3E269802E19256EC7A06D8F92A96DCCC42F40C73EB7808EACEA8A79D6BDB6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupEscalationComponent from './ncTypeSetupEscalation.component';
import ncTypeSetupEscalationService from './ncTypeSetupEscalation.svc';

let nctypesetupescalation = angular.module( 'nctypesetupescalation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupescalation', {
                "url":      '/escalation',
                "template": '<nctypesetupescalation></nctypesetupescalation>'
            } );
    } )
    .directive( 'nctypesetupescalation', ncTypeSetupEscalationComponent )
    .factory( 'ncTypeSetupEscalationService', ncTypeSetupEscalationService.factory );
export default nctypesetupescalation;