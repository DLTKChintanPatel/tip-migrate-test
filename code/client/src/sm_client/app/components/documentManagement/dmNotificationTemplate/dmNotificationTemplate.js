// LINT_TAG FAADAFA84913B1CB442F13F668D4AB2AFCF62A71529DB241FF54214EF8F259E4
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
