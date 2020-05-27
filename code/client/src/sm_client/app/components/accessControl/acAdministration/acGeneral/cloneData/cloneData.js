// LINT_TAG 6D2A419D234C34BEEC9CB8A6CACCDB0417B1F40A514AAC58357F23512A332EC7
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