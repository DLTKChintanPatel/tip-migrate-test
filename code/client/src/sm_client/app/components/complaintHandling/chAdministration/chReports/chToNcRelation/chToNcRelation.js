// LINT_TAG 97987C92A2D2F6FCDDE3577625346E2E6AEF0524A622394057581BB2FC7F4519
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