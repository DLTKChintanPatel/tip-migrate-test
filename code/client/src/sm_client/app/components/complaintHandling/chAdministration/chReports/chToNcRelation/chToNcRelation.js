// LINT_TAG 7EEB30601F3815950A048255F3A0CFCA882A7C4175F07679ED3A7B5E095EB002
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