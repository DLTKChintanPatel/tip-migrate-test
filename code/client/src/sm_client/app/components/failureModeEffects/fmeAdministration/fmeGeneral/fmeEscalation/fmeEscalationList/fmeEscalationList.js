// LINT_TAG B834A91945298F692BF33BDE3C1130CA8DB8E4E153EA4A422EA19A8AA59701B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeEscalationListComponent from './fmeEscalationList.component';
import fmeEscalationListService from './fmeEscalationList.svc';

let fmeescalationlist = angular.module( 'fmeescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmeescalation.fmeescalationlist', {
                "url":      '/fmeescalationlist',
                "template": '<fmeescalationlist></fmeescalationlist>'
            } );
    } )
    .directive( 'fmeescalationlist', fmeEscalationListComponent )
    .factory( 'fmeEscalationListService', fmeEscalationListService.factory );

export default fmeescalationlist;