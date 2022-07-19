// LINT_TAG ECC74AA55B0E1EAE38183E0E7C90EBEABA6636D825ED78C38795E59A5D9E3E27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caEscalationListComponent from './caEscalationList.component';
import caEscalationListService from './caEscalationList.svc';

let caescalationlist = angular.module( 'caescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.caescalation.caescalationlist', {
                //"abstract": true,
                "url":      '/caescalationlist',
                "template": '<caescalationlist></caescalationlist>'
            } );
    } )
    .directive( 'caescalationlist', caEscalationListComponent )
    .factory( 'caEscalationListService', caEscalationListService.factory );
export default caescalationlist;