// LINT_TAG FC89F3DE00A7E73A43F7BAA00AA3E438DFA3260DB68D7515D9051120D18E07FE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chParetoComponent from './chPareto.component';
import chParetoService from './chPareto.svc';

import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let chpareto = angular.module( 'chpareto', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chpareto', {
                //"abstract": true,
                "url":      '/chpareto',
                "template": '<chpareto></chpareto>'
            } );
    } )
    .directive( 'chpareto', chParetoComponent )
    .factory( 'chParetoService', chParetoService.factory );

export default chpareto;