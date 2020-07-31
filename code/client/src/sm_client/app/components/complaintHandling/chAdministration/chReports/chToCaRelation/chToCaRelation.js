// LINT_TAG EB278070CCB96B2157DD43A728FFAC6983544329ADC15C760DD270732BF1EB84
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