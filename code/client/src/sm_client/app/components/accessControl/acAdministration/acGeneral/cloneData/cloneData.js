// LINT_TAG 1BC718533D5E9BE3958B3A139CFB7B2E3508EFCB84122D0E127D353994D4ECE6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cloneDataComponent from './cloneData.component.js';
import cloneDataDomain from './cloneData.domain';
import cloneDataService from './cloneData.svc';
import 'angular-ui-sortable';
import exportData from './exportData/exportData';
import importData from './importData/importData';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let cloneData = angular.module( 'app.clonedata', [
    'ui.router',
    'ui.bootstrap',
    exportData.name,
    importData.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.clonedata', {
                "abstract": true,
                "url":      '/clonedata',
                "params":   {
                    "accessType": null,
                },
                "template": '<clonedata></clonedata>'
            } );
    } )
    .directive( 'clonedata', cloneDataComponent )
    .factory( 'clonedatadomain', cloneDataDomain.factory )
    .factory( 'clonedataservice', cloneDataService.factory );
export default cloneData;