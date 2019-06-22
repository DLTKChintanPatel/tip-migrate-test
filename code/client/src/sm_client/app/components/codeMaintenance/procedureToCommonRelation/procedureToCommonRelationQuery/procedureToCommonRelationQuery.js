// LINT_TAG 5A4EB1E5FF0BE5C98AE1648E2B18B98AB758D01EDD876D3864877DF6EEAE986F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureToCommonRelationQueryComponent from './procedureToCommonRelationQuery.component';
import procedureToCommonRelationQueryService from './procedureToCommonRelationQuery.svc';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';
import procedurefindForm from '../../../common/procedureCodeFindForm/procedureCodeFindForm';

let proceduretocommonrelationquery = angular.module( 'proceduretocommonrelationquery', [
    'ui.router',
    'ui.bootstrap',
    procedurefindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationquery', {
                //"abstract": true,
                "url":      '/proceduretocommonrelationquery',
                "template": '<proceduretocommonrelationquery></proceduretocommonrelationquery>'
            } );
    } )
    .directive( 'proceduretocommonrelationquery', procedureToCommonRelationQueryComponent )
    .factory( 'procedureToCommonRelationQueryService', procedureToCommonRelationQueryService.factory );
export default proceduretocommonrelationquery;