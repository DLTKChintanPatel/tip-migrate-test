// LINT_TAG 5046B40D9C713E8692CD905C9E399CBF825C662A055895ABC5236D9FCEF9AC06
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationQueryComponent from './contractToProgramRelationQuery.component';
import contractToProgramRelationQueryService from './contractToProgramRelationQuery.svc';
import ContractFindForm from '../../../../../common/contractFindForm/contractFindForm';

let contracttoprogramrelationquery = angular.module( 'contracttoprogramrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation.contracttoprogramrelationquery', {
                //"abstract": true,
                "url":      '/contracttoprogramrelationquery',
                "template": '<contracttoprogramrelationquery></contracttoprogramrelationquery>'
            } );
    } )
    .directive( 'contracttoprogramrelationquery', contractToProgramRelationQueryComponent )
    .factory( 'contractToProgramRelationQueryService', contractToProgramRelationQueryService.factory );
export default contracttoprogramrelationquery;