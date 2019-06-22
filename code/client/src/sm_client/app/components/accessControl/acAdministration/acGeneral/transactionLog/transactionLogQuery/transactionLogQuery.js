// LINT_TAG 1196AF6BF82B72FBC7F414E6CA185110C913B3C0BE65472144ADED9FD2BD4083
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import transactionLogQueryComponent from './transactionLogQuery.component';
import transactionLogQueryService from './transactionLogQuery.svc';
import LoginIdFindForm  from '../../../../../common/loginIdFindForm/loginIdFindForm';
let transactionLogquery = angular.module( 'transactionlogquery', [
    'ui.router',
    'ui.bootstrap',LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.transactionlog.transactionlogquery', {
                //"abstract": true,
                "url":      '/transactionlogquery',
                "template": '<transactionlogquery></transactionlogquery>'
            } );
    } )
    .directive( 'transactionlogquery', transactionLogQueryComponent )
    .factory( 'transactionLogQueryService', transactionLogQueryService.factory );
export default transactionLogquery;