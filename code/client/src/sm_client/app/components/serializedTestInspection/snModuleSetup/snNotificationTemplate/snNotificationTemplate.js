// LINT_TAG F64D46FDDAFBCC265CF1C41F2ADACD16BA3EEED44B5240970FF67B160AF2A08B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import snNotificationTemplateComponent from './snNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let snNotificationTemplate = angular.module( 'app.snnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.snnotificationtemplate', {
                "url":      '/snnotificationtemplate',
                "template": '<snnotificationtemplate></snnotificationtemplate>'
            } );
    } )
    .directive( 'snnotificationtemplate', snNotificationTemplateComponent );
export default snNotificationTemplate;