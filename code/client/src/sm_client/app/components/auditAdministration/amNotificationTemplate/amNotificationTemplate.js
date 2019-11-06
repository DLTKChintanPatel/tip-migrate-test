// LINT_TAG 24EFE0524B4352501C567799DD19A18743D9828CD3AF3C1D30470D1E4AB8B60
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import amNotificationTemplateComponent from './amNotificationTemplate.component';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let amNotificationTemplate = angular.module( 'app.amnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amnotificationtemplate', {
                "url":      '/amnotificationtemplate',
                "template": '<amnotificationtemplate></amnotificationtemplate>'
            } );
    } )
    .directive( 'amnotificationtemplate', amNotificationTemplateComponent );
export default amNotificationTemplate;