// LINT_TAG F09F0713B3CB7551C52DBEE3C2BBEAEFCE2788F8C7FD61AEFF0055F90FECA534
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