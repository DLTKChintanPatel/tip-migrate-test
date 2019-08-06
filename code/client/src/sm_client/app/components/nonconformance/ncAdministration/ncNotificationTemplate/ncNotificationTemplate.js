// LINT_TAG 126BBE1CD38DFC5DB4939E0311B29CD35EB947EE9575EF57B3A9B3DE395C785D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncNotificationTemplateComponent from './ncNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let ncNotificationTemplate = angular.module( 'app.ncnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncnotificationtemplate', {
                "url":      '/ncnotificationtemplate',
                "template": '<ncnotificationtemplate></ncnotificationtemplate>'
            } );
    } )
    .directive( 'ncnotificationtemplate', ncNotificationTemplateComponent );
export default ncNotificationTemplate;