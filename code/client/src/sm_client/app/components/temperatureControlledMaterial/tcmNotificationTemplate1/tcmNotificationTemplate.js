// LINT_TAG 428C63EB19C7DD4A9E9606230BB36C7F468AD9B1F84AC0A941A83ADEE3B81EA0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import tcmNotificationTemplateComponent from './tcmNotificationTemplate.component';
import genericNotificationTemplate from "../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let tcmNotificationTemplate = angular.module( 'app.tcmnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.tcmnotificationtemplate', {
                "url":      '/tcmnotificationtemplate',
                "template": '<tcmnotificationtemplate></tcmnotificationtemplate>'
            } );
    } )
    .directive( 'tcmnotificationtemplate', tcmNotificationTemplateComponent );

export default tcmNotificationTemplate;