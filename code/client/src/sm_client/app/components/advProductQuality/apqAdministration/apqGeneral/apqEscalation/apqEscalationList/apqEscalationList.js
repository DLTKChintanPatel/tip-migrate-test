// LINT_TAG 9CFA24BED5C1C25BD450C562315BC3C4A675788133F0554B590280E8D2C6DD6E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqEscalationListComponent from './apqEscalationList.component';
import apqEscalationListService from './apqEscalationList.svc';

let apqescalationlist = angular.module( 'apqescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqescalation.apqescalationlist', {
                "url":      '/apqescalationlist',
                "template": '<apqescalationlist></apqescalationlist>'
            } );
    } )
    .directive( 'apqescalationlist', apqEscalationListComponent )
    .factory( 'apqEscalationListService', apqEscalationListService.factory );

export default apqescalationlist;