// LINT_TAG ECC74AA55B0E1EAE38183E0E7C90EBEABA6636D825ED78C38795E59A5D9E3E27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationListComponent from './dmEscalationList.component';
import dmEscalationListService from './dmEscalationList.svc';

let dmescalationlist = angular.module( 'dmescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationlist', {
                //"abstract": true,
                "url":      '/dmescalationlist',
                "template": '<dmescalationlist></dmescalationlist>'
            } );
    } )
    .directive( 'dmescalationlist', dmEscalationListComponent )
    .factory( 'dmEscalationListService', dmEscalationListService.factory );
export default dmescalationlist;