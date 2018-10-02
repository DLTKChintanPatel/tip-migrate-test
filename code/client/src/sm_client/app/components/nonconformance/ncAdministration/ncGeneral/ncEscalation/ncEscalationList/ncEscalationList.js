// LINT_TAG ECC74AA55B0E1EAE38183E0E7C90EBEABA6636D825ED78C38795E59A5D9E3E27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationListComponent from './ncEscalationList.component';
import ncEscalationListService from './ncEscalationList.svc';

let ncescalationlist = angular.module( 'ncescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation.ncescalationlist', {
                //"abstract": true,
                "url":      '/ncescalationlist',
                "template": '<ncescalationlist></ncescalationlist>'
            } );
    } )
    .directive( 'ncescalationlist', ncEscalationListComponent )
    .factory( 'ncEscalationListService', ncEscalationListService.factory );
export default ncescalationlist;