// LINT_TAG 3E0BBF1CA6E44B88DA95072FCDD328344E630CF3DA7703E1FAFC084150D83E9B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtEscalationComponent from './gtEscalation.component.js';
import gtEscalationDomain from './gtEscalation.domain';
import gtEscalationService from './gtEscalation.svc';
import 'angular-ui-sortable';
import gtEscalationQuery from './gtEscalationQuery/gtEscalationQuery';
import gtEscalationList from './gtEscalationList/gtEscalationList';
import gtEscalationResult from './gtEscalationResult/gtEscalationResult';



let gtEscalation = angular.module( 'app.gtescalation', [
    'ui.router',
    'ui.bootstrap',
    gtEscalationList.name,
    gtEscalationQuery.name,
    gtEscalationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gtescalation', {
                "abstract": true,
                "url":      '/gtescalation',
                "template": '<gtescalation></gtescalation>'
            } );
    } )
    .directive( 'gtescalation', gtEscalationComponent )
    .factory( 'gtescalationdomain', gtEscalationDomain.factory )
    .factory( 'gtescalationservice', gtEscalationService.factory );
export default gtEscalation;