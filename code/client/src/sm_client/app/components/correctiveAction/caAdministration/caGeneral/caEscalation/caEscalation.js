// LINT_TAG 3E0BBF1CA6E44B88DA95072FCDD328344E630CF3DA7703E1FAFC084150D83E9B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caEscalationComponent from './caEscalation.component.js';
import caEscalationDomain from './caEscalation.domain';
import caEscalationService from './caEscalation.svc';
import 'angular-ui-sortable';
import caEscalationQuery from './caEscalationQuery/caEscalationQuery';
import caEscalationList from './caEscalationList/caEscalationList';
import caEscalationResult from './caEscalationResult/caEscalationResult';



let caEscalation = angular.module( 'app.caescalation', [
    'ui.router',
    'ui.bootstrap',
    caEscalationList.name,
    caEscalationQuery.name,
    caEscalationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.caescalation', {
                "abstract": true,
                "url":      '/caescalation',
                "template": '<caescalation></caescalation>'
            } );
    } )
    .directive( 'caescalation', caEscalationComponent )
    .factory( 'caescalationdomain', caEscalationDomain.factory )
    .factory( 'caescalationservice', caEscalationService.factory );
export default caEscalation;