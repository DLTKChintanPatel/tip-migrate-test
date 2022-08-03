// LINT_TAG 6EABE044BAA0121A2EE2F70B7DDB9CF4E67A9C892165BB244946B3AB1CB17BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chToNcRelationComponent from './chToNcRelation.component';
import chToNcRelationService from './chToNcRelation.svc';

import locationFindForm from '../../../../common/locationFindForm/locationFindForm';

let chtoncrelation = angular.module( 'chtoncrelation', [
    'ui.router',
    'ui.bootstrap',
    locationFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chtoncrelation', {
                //"abstract": true,
                "url":      '/chtoncrelation',
                "template": '<chtoncrelation></chtoncrelation>'
            } );
    } )
    .directive( 'chtoncrelation', chToNcRelationComponent )
    .factory( 'chToNcRelationService', chToNcRelationService.factory );

export default chtoncrelation;