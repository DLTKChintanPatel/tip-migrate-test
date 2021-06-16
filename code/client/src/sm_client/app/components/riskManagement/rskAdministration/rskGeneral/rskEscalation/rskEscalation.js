// LINT_TAG 756C8F7B6646704358038BBA270E0D01E23069194A26E7561F6D7FE866EA41B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskEscalationComponent from './rskEscalation.component.js';
import rskEscalationDomain from './rskEscalation.domain';
import rskEscalationService from './rskEscalation.svc';
import 'angular-ui-sortable';
import rskEscalationQuery from './rskEscalationQuery/rskEscalationQuery';
import rskEscalationList from './rskEscalationList/rskEscalationList';
import rskEscalationResult from './rskEscalationResult/rskEscalationResult';

let rskEscalation = angular.module( 'app.rskescalation', [
    'ui.router',
    'ui.bootstrap',
    rskEscalationList.name,
    rskEscalationQuery.name,
    rskEscalationResult.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskescalation', {
                "abstract": true,
                "url":      '/rskescalation',
                "template": '<rskescalation></rskescalation>'
            } );
    } )
    .directive( 'rskescalation', rskEscalationComponent )
    .factory( 'rskescalationdomain', rskEscalationDomain.factory )
    .factory( 'rskescalationservice', rskEscalationService.factory );

export default rskEscalation;