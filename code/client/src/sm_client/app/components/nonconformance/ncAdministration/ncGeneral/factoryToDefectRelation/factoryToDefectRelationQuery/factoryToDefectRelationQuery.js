// LINT_TAG F52D824BD6623FAD43BB3D5A0DA43D015ABBDC2AA01A684849C85472E430E38B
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