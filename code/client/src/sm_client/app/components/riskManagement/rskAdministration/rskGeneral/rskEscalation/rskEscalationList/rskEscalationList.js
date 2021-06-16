// LINT_TAG 9CFA24BED5C1C25BD450C562315BC3C4A675788133F0554B590280E8D2C6DD6E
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