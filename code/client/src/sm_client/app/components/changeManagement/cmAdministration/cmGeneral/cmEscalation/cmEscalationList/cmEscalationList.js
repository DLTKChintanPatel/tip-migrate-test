// LINT_TAG 9CFA24BED5C1C25BD450C562315BC3C4A675788133F0554B590280E8D2C6DD6E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cmEscalationListComponent from './cmEscalationList.component';
import cmEscalationListService from './cmEscalationList.svc';

let cmescalationlist = angular.module( 'cmescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmescalation.cmescalationlist', {
                "url":      '/cmescalationlist',
                "template": '<cmescalationlist></cmescalationlist>'
            } );
    } )
    .directive( 'cmescalationlist', cmEscalationListComponent )
    .factory( 'cmEscalationListService', cmEscalationListService.factory );

export default cmescalationlist;