
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtNotificationTemplateComponent from './gtNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let gtNotificationTemplate = angular.module( 'app.gtnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gtnotificationtemplate', {
                "url":      '/gtnotificationtemplate',
                "template": '<gtnotificationtemplate></gtnotificationtemplate>'
            } );
    } )
    .directive( 'gtnotificationtemplate', gtNotificationTemplateComponent );
export default gtNotificationTemplate;