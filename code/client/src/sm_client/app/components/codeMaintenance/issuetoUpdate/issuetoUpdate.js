// LINT_TAG AF09B793ADBC8A604B1B04100D73ED38B4CF1DFAC78D365E153D20F30362E164
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import issuetoUpdateComponent from './issuetoUpdate.component';
import issuetoUpdateService from './issuetoUpdate.svc';
import loginIdFindFormModule from '../../common/loginIdFindForm/loginIdFindForm';
import  assetNumberFindFormModule  from '../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindFormModule from '../../common/locationFindForm/locationFindForm';
import  workCenterFindFormModule  from '../../common/workCenterFindForm/workCenterFindForm';

let issuetoUpdate = angular.module( 'app.issuetoupdate', [
    'ui.router',
    'ui.bootstrap',
    assetNumberFindFormModule.name,
    loginIdFindFormModule.name,
    locationFindFormModule.name,
    workCenterFindFormModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.issuetoupdate', {
                //"abstract": true,
                "url":      '/issuetoupdate',
                "template": '<issuetoupdate></issuetoupdate>'
            } );
    } )
    .directive( 'issuetoupdate', issuetoUpdateComponent )
    .factory( 'issuetoUpdateService', issuetoUpdateService.factory );
export default issuetoUpdate;