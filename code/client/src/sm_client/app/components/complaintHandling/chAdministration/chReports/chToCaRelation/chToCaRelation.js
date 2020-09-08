// LINT_TAG 378E1A873B0AF3908F41458BBD014F7A2FBAC6B1C3468A337E7A734285DA1560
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