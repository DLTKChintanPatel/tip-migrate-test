// LINT_TAG D943165F396C232509E86F2C8CAB47D7508A41BA6514ACB450E839D9003A52A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectToFactoryRelationComponent from './defectToFactoryRelation.component.js';
import defectToFactoryRelationDomain from './defectToFactoryRelation.domain';
import defectToFactoryRelationService from './defectToFactoryRelation.svc';
import 'angular-ui-sortable';
import defectToFactoryRelationQuery from './defectToFactoryRelationQuery/defectToFactoryRelationQuery';
import defectToFactoryRelationList from './defectToFactoryRelationList/defectToFactoryRelationList';
import defectToFactoryRelationFactoryCode from './defectToFactoryRelationFactoryCode/defectToFactoryRelationFactoryCode';



let defectToFactoryRelation = angular.module( 'app.defecttofactoryrelation', [
    'ui.router',
    'ui.bootstrap',
    defectToFactoryRelationList.name,
    defectToFactoryRelationQuery.name,
    defectToFactoryRelationFactoryCode.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defecttofactoryrelation', {
                "abstract": true,
                "url":      '/defecttofactoryrelation',
                "template": '<defecttofactoryrelation></defecttofactoryrelation>'
            } );
    } )
    .directive( 'defecttofactoryrelation', defectToFactoryRelationComponent )
    .factory( 'defecttofactoryrelationdomain', defectToFactoryRelationDomain.factory )
    .factory( 'defecttofactoryrelationservice', defectToFactoryRelationService.factory );
export default defectToFactoryRelation;