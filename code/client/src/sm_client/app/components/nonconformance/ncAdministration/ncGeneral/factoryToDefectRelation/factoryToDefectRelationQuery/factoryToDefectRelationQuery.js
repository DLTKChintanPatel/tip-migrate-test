// LINT_TAG 6CBE025130CB4ECBE7C8D1E3C0F950F58A318E6A59AA71F0A94A51F584799F81
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationQueryComponent from './factoryToDefectRelationQuery.component';
import factoryToDefectRelationQueryService from './factoryToDefectRelationQuery.svc';
import FactoryFindForm from '../../../../../common/factoryFindForm/factoryFindForm';

let factorytodefectrelationquery = angular.module( 'factorytodefectrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationquery', {
                //"abstract": true,
                "url":      '/factorytodefectrelationquery',
                "template": '<factorytodefectrelationquery></factorytodefectrelationquery>'
            } );
    } )
    .directive( 'factorytodefectrelationquery', factoryToDefectRelationQueryComponent )
    .factory( 'factoryToDefectRelationQueryService', factoryToDefectRelationQueryService.factory );
export default factorytodefectrelationquery;