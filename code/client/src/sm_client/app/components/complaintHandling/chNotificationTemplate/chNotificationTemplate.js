// LINT_TAG 3A43E05FDE6867FAB0756287AA999128246638DC49AD8DAAC3D4E16BC47237AA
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
