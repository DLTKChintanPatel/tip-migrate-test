// LINT_TAG 4E23BBBF2208A5A6DF726FA19370C447B580B5FCEE3AC6ABACF13D013E015695
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import importExportBuSettingsComponent from './importExportBuSettings.component.js';
import importExportBuSettingsDomain from './importExportBuSettings.domain';
import importExportBuSettingsService from './importExportBuSettings.svc';
import exportImportLog from './exportImportLog/exportImportLog';
import 'angular-ui-sortable';

let importExportBuSettings = angular.module( 'app.importexportbusettings', [
    'ui.router',
    'ui.bootstrap',
    exportImportLog.name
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