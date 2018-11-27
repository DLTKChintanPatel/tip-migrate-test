// LINT_TAG C02AD0941A22F7E1B7B34F33496FF20AF2EC1C6D80D15521535B22945EF12CD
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