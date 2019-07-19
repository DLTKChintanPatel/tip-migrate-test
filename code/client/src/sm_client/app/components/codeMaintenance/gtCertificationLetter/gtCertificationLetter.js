// LINT_TAG 755EA55810F754F4841773571400C7CA6EC4BD41730DAC0853BEC8BF29157A43
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtCertificationLetterComponent from './gtCertificationLetter.component';
import gtCertificationLetterService from './gtCertificationLetter.svc';

let gtCertificationLetter = angular.module( 'app.gtcertificationletter', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtcertificationletter', {
                //"abstract": true,
                "url":      '/gtcertificationletter',
                "template": '<gtcertificationletter></gtcertificationletter>'
            } );
    } )
    .directive( 'gtcertificationletter', gtCertificationLetterComponent )
    .factory( 'gtCertificationLetterService', gtCertificationLetterService.factory );
export default gtCertificationLetter;