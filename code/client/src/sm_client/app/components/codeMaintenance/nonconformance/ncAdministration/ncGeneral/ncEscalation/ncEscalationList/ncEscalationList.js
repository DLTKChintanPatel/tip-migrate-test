// LINT_TAG AC1651D2D8286490ED164AC8D531D84F30852F1C841F89F3520DCDE49ABA980F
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