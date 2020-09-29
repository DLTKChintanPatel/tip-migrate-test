// LINT_TAG 756C8F7B6646704358038BBA270E0D01E23069194A26E7561F6D7FE866EA41B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqEscalationComponent from './apqEscalation.component.js';
import apqEscalationDomain from './apqEscalation.domain';
import apqEscalationService from './apqEscalation.svc';
import 'angular-ui-sortable';
import apqEscalationQuery from './apqEscalationQuery/apqEscalationQuery';
import apqEscalationList from './apqEscalationList/apqEscalationList';
import apqEscalationResult from './apqEscalationResult/apqEscalationResult';

let apqEscalation = angular.module( 'app.apqescalation', [
    'ui.router',
    'ui.bootstrap',
    apqEscalationList.name,
    apqEscalationQuery.name,
    apqEscalationResult.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqescalation', {
                "abstract": true,
                "url":      '/apqescalation',
                "template": '<apqescalation></apqescalation>'
            } );
    } )
    .directive( 'apqescalation', apqEscalationComponent )
    .factory( 'apqescalationdomain', apqEscalationDomain.factory )
    .factory( 'apqescalationservice', apqEscalationService.factory );

export default apqEscalation;