// LINT_TAG 5C78DF4A1D98B000F4138665B6050D443FD54F20FE8692C63A76B96FB1F158AE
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