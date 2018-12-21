// LINT_TAG 4751CEBC304A269D67C74F297FFE31F0AE3A057032265169DEC4DAABA380F3D6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationListComponent from './dmEscalationList.component';
import dmEscalationListService from './dmEscalationList.svc';

let dmescalationlist = angular.module( 'dmescalationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationlist', {
                //"abstract": true,
                "url":      '/dmescalationlist',
                "template": '<dmescalationlist></dmescalationlist>'
            } );
    } )
    .directive( 'dmescalationlist', dmEscalationListComponent )
    .factory( 'dmEscalationListService', dmEscalationListService.factory );
export default dmescalationlist;