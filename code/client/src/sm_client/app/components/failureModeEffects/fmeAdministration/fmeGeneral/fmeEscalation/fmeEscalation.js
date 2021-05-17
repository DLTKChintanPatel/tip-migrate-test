// LINT_TAG DD9B7643805F463D83CEF3DFE49503E95886F96DAB714031F6DD137C2017BAC9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeEscalationComponent from './fmeEscalation.component.js';
import fmeEscalationDomain from './fmeEscalation.domain.js';
import fmeEscalationService from './fmeEscalation.svc';
import 'angular-ui-sortable';
import fmeEscalationQuery from './fmeEscalationQuery/fmeEscalationQuery.js';
import fmeEscalationList from './fmeEscalationList/fmeEscalationList.js';
import fmeEscalationResult from './fmeEscalationResult/fmeEscalationResult.js';

let fmeEscalation = angular.module( 'app.fmeescalation', [
    'ui.router',
    'ui.bootstrap',
    fmeEscalationList.name,
    fmeEscalationQuery.name,
    fmeEscalationResult.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmeescalation', {
                "abstract": true,
                "url":      '/fmeescalation',
                "template": '<fmeescalation></fmeescalation>'
            } );
    } )
    .directive( 'fmeescalation', fmeEscalationComponent )
    .factory( 'fmeescalationdomain', fmeEscalationDomain.factory )
    .factory( 'fmeescalationservice', fmeEscalationService.factory );

export default fmeEscalation;