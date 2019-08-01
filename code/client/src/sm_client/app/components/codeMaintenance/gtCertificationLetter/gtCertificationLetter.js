// LINT_TAG AE52923BE8B9A189D63FD21F97517A82D9DFCE3F50EA1C76946CEB3570501082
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