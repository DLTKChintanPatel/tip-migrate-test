// LINT_TAG F2F68F56D932227AA8B2CAFC46973052CFFB44968A27CB50548A5BA824E3DCD6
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