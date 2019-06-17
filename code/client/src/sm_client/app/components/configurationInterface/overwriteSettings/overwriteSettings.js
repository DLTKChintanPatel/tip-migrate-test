// LINT_TAG 3636FA842B5FD7A6AE872E6908B2D3615847CCE8B64712053004EAD4F5DB8CE3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import overwriteSettingsComponent from './overwriteSettings.component';
import overwriteSettingsService from './overwriteSettings.svc';
import grid from '../../grid/grid';
let overwriteSettings = angular.module('interfaceOverwriteSettings', [
    'ui.router',
    'ui.bootstrap',
    grid.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.configurationinterface.overwritesettings', {
                "url":      '/overwritesettings',
                "template": '<overwritesettings></overwritesettings>'
            } );
    } )
    .directive('overwritesettings', overwriteSettingsComponent)
    .factory( 'overwriteSettingsService', overwriteSettingsService.factory );
export default overwriteSettings;