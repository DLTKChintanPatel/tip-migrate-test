// LINT_TAG F125E2532AF3905B48DC220CE478B17532DA21154DA7899D26CA256D8E9BF6F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeEscalationQueryComponent from './fmeEscalationQuery.component';
import fmeEscalationQueryService from './fmeEscalationQuery.svc';

let fmeescalationquery = angular.module( 'fmeescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmeescalation.fmeescalationquery', {
                "url":      '/fmeescalationquery',
                "template": '<fmeescalationquery></fmeescalationquery>'
            } );
    } )
    .directive( 'fmeescalationquery', fmeEscalationQueryComponent )
    .factory( 'fmeEscalationQueryService', fmeEscalationQueryService.factory );

export default fmeescalationquery;