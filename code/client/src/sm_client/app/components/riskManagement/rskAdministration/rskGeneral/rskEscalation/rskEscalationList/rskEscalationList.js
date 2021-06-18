// LINT_TAG 3D27CF27109E2070B58129FC4A38FCFA36558CA96BFDF801BA0EFE1A253B1226
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskEscalationListComponent from './rskEscalationList.component';
import rskEscalationListService from './rskEscalationList.svc';

let rskescalationlist = angular.module( 'rskescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskescalation.rskescalationlist', {
                "url":      '/rskescalationlist',
                "template": '<rskescalationlist></rskescalationlist>'
            } );
    } )
    .directive( 'rskescalationlist', rskEscalationListComponent )
    .factory( 'rskEscalationListService', rskEscalationListService.factory );

export default rskescalationlist;