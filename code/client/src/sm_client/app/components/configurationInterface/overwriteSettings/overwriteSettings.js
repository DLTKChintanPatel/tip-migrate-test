// LINT_TAG F0D713EBD21A59B84B09576E7F54616FE88777FCF4034DFFBBBEDAB284AD01CE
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