// LINT_TAG 74B17959970009C6976E8AE0723EB1CE451B04C33A4CA3B0D7789868213C437B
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