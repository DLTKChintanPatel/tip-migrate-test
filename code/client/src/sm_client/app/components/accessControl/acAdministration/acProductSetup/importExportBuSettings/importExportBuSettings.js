// LINT_TAG ADBF5B057F5A1D95315FB0FC9A9D7EB97389ED111C1804F23B703AAB568F2E7A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import importExportBuSettingsComponent from './importExportBuSettings.component.js';
import importExportBuSettingsDomain from './importExportBuSettings.domain';
import importExportBuSettingsService from './importExportBuSettings.svc';
import 'angular-ui-sortable';

let importExportBuSettings = angular.module( 'app.importexportbusettings', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.importexportbusettings', {
                "url":      '/importexportbusettings',
                "template": '<importexportbusettings></importexportbusettings>'
            } );
    } )
    .directive( 'importexportbusettings', importExportBuSettingsComponent )
    .factory( 'importExportBuSettingsDomain', importExportBuSettingsDomain.factory )
    .factory( 'importExportBuSettingsService', importExportBuSettingsService.factory );
export default importExportBuSettings;