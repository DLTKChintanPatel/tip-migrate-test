// LINT_TAG 7AB69456140F87D5A472803AA3B0DF3839BC9290B206FFB41450A6662A1F7448
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chNotificationTemplateComponent from './chNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let chNotificationTemplate = angular.module( 'app.chnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chnotificationtemplate', {
                "url":      '/chnotificationtemplate',
                "template": '<chnotificationtemplate></chnotificationtemplate>'
            } );
    } )
    .directive( 'chnotificationtemplate', chNotificationTemplateComponent );
export default chNotificationTemplate;
