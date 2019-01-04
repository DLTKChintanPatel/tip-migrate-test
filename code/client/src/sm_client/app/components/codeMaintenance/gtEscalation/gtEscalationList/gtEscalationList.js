// LINT_TAG ECC74AA55B0E1EAE38183E0E7C90EBEABA6636D825ED78C38795E59A5D9E3E27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtEscalationListComponent from './gtEscalationList.component';
import gtEscalationListService from './gtEscalationList.svc';

let gtescalationlist = angular.module( 'gtescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gtescalation.gtescalationlist', {
                //"abstract": true,
                "url":      '/gtescalationlist',
                "template": '<gtescalationlist></gtescalationlist>'
            } );
    } )
    .directive( 'gtescalationlist', gtEscalationListComponent )
    .factory( 'gtEscalationListService', gtEscalationListService.factory );
export default gtescalationlist;