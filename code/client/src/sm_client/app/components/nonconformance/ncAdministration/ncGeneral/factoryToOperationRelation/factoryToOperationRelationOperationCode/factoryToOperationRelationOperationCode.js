// LINT_TAG ADFF470660607C7739D97E6CFC6D2293DF92F06262A65E2B380046FCEB84C3FB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToOperationRelationOperationCodeComponent from './factoryToOperationRelationOperationCode.component';
import factoryToOperationRelationOperationCodeService from './factoryToOperationRelationOperationCode.svc';
import OperationFindForm from '../../../../../common/operationFindForm/operationFindForm';

let factorytooperationrelationoperationcode = angular.module( 'factorytooperationrelationoperationcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytooperationrelation.factorytooperationrelationoperationcode', {
                //"abstract": true,
                "url":      '/factorytooperationrelationoperationcode',
                "template": '<factorytooperationrelationoperationcode></factorytooperationrelationoperationcode>'
            } );
    } )
    .directive( 'factorytooperationrelationoperationcode', factoryToOperationRelationOperationCodeComponent )
    .factory( 'factoryToOperationRelationOperationCodeService', factoryToOperationRelationOperationCodeService.factory );
export default factorytooperationrelationoperationcode;