// LINT_TAG C504DE9CCC6274D55DECD3C4C693F4EAA3875CE0142972E237AE40DFF52ECBB5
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