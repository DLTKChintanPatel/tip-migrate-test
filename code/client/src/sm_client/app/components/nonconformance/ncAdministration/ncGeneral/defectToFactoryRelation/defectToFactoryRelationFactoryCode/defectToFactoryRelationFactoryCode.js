// LINT_TAG ADFF470660607C7739D97E6CFC6D2293DF92F06262A65E2B380046FCEB84C3FB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import defectToFactoryRelationFactoryCodeComponent from './defectToFactoryRelationFactoryCode.component';
import defectToFactoryRelationFactoryCodeService from './defectToFactoryRelationFactoryCode.svc';
import FactoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';

let defecttofactoryrelationfactorycode = angular.module( 'defecttofactoryrelationfactorycode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.defecttofactoryrelation.defecttofactoryrelationfactorycode', {
                //"abstract": true,
                "url":      '/defecttofactoryrelationfactorycode',
                "template": '<defecttofactoryrelationfactorycode></defecttofactoryrelationfactorycode>'
            } );
    } )
    .directive( 'defecttofactoryrelationfactorycode', defectToFactoryRelationFactoryCodeComponent )
    .factory( 'defectToFactoryRelationFactoryCodeService', defectToFactoryRelationFactoryCodeService.factory );
export default defecttofactoryrelationfactorycode;