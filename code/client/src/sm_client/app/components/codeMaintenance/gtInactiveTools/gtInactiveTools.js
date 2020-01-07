// LINT_TAG 10A26707BC94080CFCC8051B66368D799F555FAA91C12AF4BE3BE2A9B4AA9E03
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtInactiveToolsComponent from './gtInactiveTools.component';
import gtInactiveToolsService from './gtInactiveTools.svc';

import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';

let gtInactiveTools = angular.module( 'app.gtinactivetools', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtinactivetools', {
                //"abstract": true,
                "url":      '/gtinactivetools',
                "template": '<gtinactivetools></gtinactivetools>'
            } );
    } )
    .directive( 'gtinactivetools', gtInactiveToolsComponent )
    .factory( 'gtInactiveToolsService', gtInactiveToolsService.factory );
export default gtInactiveTools;