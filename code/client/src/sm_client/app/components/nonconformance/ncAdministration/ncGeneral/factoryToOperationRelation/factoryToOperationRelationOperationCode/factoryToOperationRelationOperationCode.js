// LINT_TAG 5C3BBAD270D84580B2B0D4D78CBEFA303B7559A54ED06B80E664BE8D4A6518CB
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