// LINT_TAG 49A1C7D5A60738866A705E96E89FB213C3D7561A0F283D7EF0D8D25020270DDB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import apqNotificationTemplateComponent from './apqNotificationTemplate.component.js';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let apqNotificationTemplate = angular.module( 'app.apqnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqnotificationtemplate', {
                "url":      '/apqnotificationtemplate',
                "template": '<apqnotificationtemplate></apqnotificationtemplate>'
            } );
    } )
    .directive( 'apqnotificationtemplate', apqNotificationTemplateComponent );
export default apqNotificationTemplate;