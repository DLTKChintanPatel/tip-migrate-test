// LINT_TAG F3FB2CC9684C76EE4BA1A9F2376F2734A1044372D036AE9C7AAE6FDCE220DA50
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmNotificationTemplateComponent from './dmNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from '../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate';

let dmNotificationTemplate = angular.module( 'app.dmnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmnotificationtemplate', {
                "url":      '/dmnotificationtemplate',
                "template": '<dmnotificationtemplate></dmnotificationtemplate>'
            } );
    } )
    .directive( 'dmnotificationtemplate', dmNotificationTemplateComponent );
export default dmNotificationTemplate;
