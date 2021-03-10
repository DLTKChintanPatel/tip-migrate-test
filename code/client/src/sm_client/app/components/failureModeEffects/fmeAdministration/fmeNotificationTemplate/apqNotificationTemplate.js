// LINT_TAG A89ED0E02451CB6F69C17F611C39DEE3FD94CEE48C0DF71D986DE7104605DF47
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import fmeNotificationTemplateComponent from './fmeNotificationTemplate.component.js';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let fmeNotificationTemplate = angular.module( 'app.fmenotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmenotificationtemplate', {
                "url":      '/fmenotificationtemplate',
                "template": '<fmenotificationtemplate></fmenotificationtemplate>'
            } );
    } )
    .directive( 'fmenotificationtemplate', fmeNotificationTemplateComponent );
export default fmeNotificationTemplate;