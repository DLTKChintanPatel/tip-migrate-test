// LINT_TAG 95929A85849020D933AE8CFDEECCEE0DAB043290692876168692547EF86B2B3B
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