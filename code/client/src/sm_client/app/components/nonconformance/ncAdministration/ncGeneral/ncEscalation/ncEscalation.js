// LINT_TAG 14CFA6E26AF038209C5C91C1C5AFFB8B2F2A4C6336CFFE764F9D55568C404B40
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationComponent from './ncEscalation.component.js';
import ncEscalationDomain from './ncEscalation.domain';
import ncEscalationService from './ncEscalation.svc';
import 'angular-ui-sortable';
import ncEscalationQuery from './ncEscalationQuery/ncEscalationQuery';
import ncEscalationList from './ncEscalationList/ncEscalationList';
import ncEscalationResult from './ncEscalationResult/ncEscalationResult';



let ncEscalation = angular.module( 'app.ncescalation', [
    'ui.router',
    'ui.bootstrap',
    ncEscalationList.name,
    ncEscalationQuery.name,
    ncEscalationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation', {
                "abstract": true,
                "url":      '/ncescalation',
                "template": '<ncescalation></ncescalation>'
            } );
    } )
    .directive( 'ncescalation', ncEscalationComponent )
    .factory( 'ncescalationdomain', ncEscalationDomain.factory )
    .factory( 'ncescalationservice', ncEscalationService.factory );
export default ncEscalation;