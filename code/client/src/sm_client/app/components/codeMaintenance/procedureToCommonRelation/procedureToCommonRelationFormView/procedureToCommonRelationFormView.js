// LINT_TAG 2429C84CE523A8DB0552EA80C58EF9B0F6DBDBACC5DFDE1F45E88D62F909B9A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureToCommonRelationFormViewComponent from './procedureToCommonRelationFormView.component';
import procedureToCommonRelationFormViewService from './procedureToCommonRelationFormView.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';

let proceduretocommonrelationformview = angular.module( 'proceduretocommonrelationformview', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationformview', {
                //"abstract": true,
                "url":      '/proceduretocommonrelationformview',
                "template": '<proceduretocommonrelationformview></proceduretocommonrelationformview>'
            } );
    } )
    .directive( 'proceduretocommonrelationformview', procedureToCommonRelationFormViewComponent )
    .factory( 'procedureToCommonRelationFormViewService', procedureToCommonRelationFormViewService.factory );
export default proceduretocommonrelationformview;