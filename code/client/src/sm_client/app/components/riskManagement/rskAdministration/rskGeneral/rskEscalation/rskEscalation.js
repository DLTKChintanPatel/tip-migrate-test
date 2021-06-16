// LINT_TAG AF767DC4B96DB5FDC11ABA5500C63CE37A5CC807626C76C61B8973EDA6AD85DF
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