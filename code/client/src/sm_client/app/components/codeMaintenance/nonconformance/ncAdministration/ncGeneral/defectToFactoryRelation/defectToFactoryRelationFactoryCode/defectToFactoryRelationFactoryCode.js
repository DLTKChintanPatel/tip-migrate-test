// LINT_TAG BA938F010F936786820F659761EEFA2197621F5FF3015C68BCE591706C4E9483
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