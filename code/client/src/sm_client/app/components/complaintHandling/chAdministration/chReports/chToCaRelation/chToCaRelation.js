// LINT_TAG 13D5AE992EF8CA1716C64E7629F8001B52AB1FB38369176C03956E2D0EEF403E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chToCaRelationComponent from './chToCaRelation.component';
import chToCaRelationService from './chToCaRelation.svc';

import locationFindForm from '../../../../common/locationFindForm/locationFindForm';

let chtocarelation = angular.module( 'chtocarelation', [
    'ui.router',
    'ui.bootstrap',
    locationFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chtocarelation', {
                //"abstract": true,
                "url":      '/chtocarelation',
                "template": '<chtocarelation></chtocarelation>'
            } );
    } )
    .directive( 'chtocarelation', chToCaRelationComponent )
    .factory( 'chToCaRelationService', chToCaRelationService.factory );

export default chtocarelation;