// LINT_TAG 49C23BAA01378B140AFF93F5CF6A19640275E4368B6C5A7285465312F0250AE9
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