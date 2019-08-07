// LINT_TAG D49E1E3F51AD3360E79200EE6680185C511DE8F71A85FC23D0B8333271170449
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caNotificationTemplateComponent from './caNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let caNotificationTemplate = angular.module( 'app.canotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.canotificationtemplate', {
                "url":      '/canotificationtemplate',
                "template": '<canotificationtemplate></canotificationtemplate>'
            } );
    } )
    .directive( 'canotificationtemplate', caNotificationTemplateComponent );
export default caNotificationTemplate;