// LINT_TAG AE8808B353B138ABA3A9FEC03712B90245BA7E90C9B02C5B9C3A86BA9F9AF295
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
import  workCenterFindFormModule  from '../../common/workCenterFind/workCenterFind';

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