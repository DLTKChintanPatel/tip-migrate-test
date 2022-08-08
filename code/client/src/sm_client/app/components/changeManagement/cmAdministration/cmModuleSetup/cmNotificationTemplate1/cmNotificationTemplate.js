// LINT_TAG D3BE4C7CBAE3D18A55B8F5812DACCD89691EBA53D9BFAF37B90B5D246E9AD12E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import cmNotificationTemplateComponent from './cmNotificationTemplate.component.js';
import genericNotificationTemplate from "../../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let cmNotificationTemplate = angular.module( 'app.cmnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmnotificationtemplate', {
                "url":      '/cmnotificationtemplate',
                "template": '<cmnotificationtemplate></cmnotificationtemplate>'
            } );
    } )
    .directive( 'cmnotificationtemplate', cmNotificationTemplateComponent );
export default cmNotificationTemplate;