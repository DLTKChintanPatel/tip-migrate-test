// LINT_TAG 327D15051552977AF40D0E1AEEBB9CE569D8DB843D51C8FA00A5D70140CFBB64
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