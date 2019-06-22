'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectToFactoryRelationQueryComponent from './defectToFactoryRelationQuery.component';
import defectToFactoryRelationQueryService from './defectToFactoryRelationQuery.svc';
import DefectCodeFindForm from '../../../../../common/defectCodeFindForm/defectCodeFindForm';

let defecttofactoryrelationquery = angular.module( 'defecttofactoryrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defecttofactoryrelation.defecttofactoryrelationquery', {
                //"abstract": true,
                "url":      '/defecttofactoryrelationquery',
                "template": '<defecttofactoryrelationquery></defecttofactoryrelationquery>'
            } );
    } )
    .directive( 'defecttofactoryrelationquery', defectToFactoryRelationQueryComponent )
    .factory( 'defectToFactoryRelationQueryService', defectToFactoryRelationQueryService.factory );
export default defecttofactoryrelationquery;