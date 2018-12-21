// LINT_TAG 10E4D17C19BBCEC0C8A6CDE70D8ED942F4FD6BC2213E12F197D5DD4EAF4E3525
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationComponent from './dmEscalation.component.js';
import dmEscalationDomain from './dmEscalation.domain';
import dmEscalationService from './dmEscalation.svc';
import 'angular-ui-sortable';
import dmEscalationQuery from './dmEscalationQuery/dmEscalationQuery';
import dmEscalationList from './dmEscalationList/dmEscalationList';
import dmEscalationResult from './dmEscalationResult/dmEscalationResult';



let dmEscalation = angular.module( 'app.dmescalation', [
    'ui.router',
    'ui.bootstrap',
    dmEscalationList.name,
    dmEscalationQuery.name,
    dmEscalationResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation', {
                "abstract": true,
                "url":      '/dmescalation',
                "template": '<dmescalation></dmescalation>'
            } );
    } )
    .directive( 'dmescalation', dmEscalationComponent )
    .factory( 'dmescalationdomain', dmEscalationDomain.factory )
    .factory( 'dmescalationservice', dmEscalationService.factory );
export default dmEscalation;