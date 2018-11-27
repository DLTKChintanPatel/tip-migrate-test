// LINT_TAG F6B803F5DDD5A453840095197A5942B3C66A14CA396A6267224AE74AE213F9E4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectToFactoryRelationListComponent from './defectToFactoryRelationList.component';
import defectToFactoryRelationListService from './defectToFactoryRelationList.svc';

let defecttofactoryrelationlist = angular.module( 'defecttofactoryrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defecttofactoryrelation.defecttofactoryrelationlist', {
                //"abstract": true,
                "url":      '/defecttofactoryrelationlist',
                "template": '<defecttofactoryrelationlist></defecttofactoryrelationlist>'
            } );
    } )
    .directive( 'defecttofactoryrelationlist', defectToFactoryRelationListComponent )
    .factory( 'defectToFactoryRelationListService', defectToFactoryRelationListService.factory );
export default defecttofactoryrelationlist;