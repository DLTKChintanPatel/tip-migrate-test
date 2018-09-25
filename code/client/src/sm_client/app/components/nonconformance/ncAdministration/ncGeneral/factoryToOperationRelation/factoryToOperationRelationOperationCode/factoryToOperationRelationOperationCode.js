// LINT_TAG 8A77B58509B1E91344345F7C7DE74C77105464DBA2294148CDF27B87C4B37C32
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