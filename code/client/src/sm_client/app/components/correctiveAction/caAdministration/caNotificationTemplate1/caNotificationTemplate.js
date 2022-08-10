// LINT_TAG F08FD0A9D4588B018E18C28AAF389DA6C08C6ADBB1075D7D7C69062B6FA13809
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