// LINT_TAG F64D46FDDAFBCC265CF1C41F2ADACD16BA3EEED44B5240970FF67B160AF2A08B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncNotificationTemplateComponent from './ncNotificationTemplate.component.js';
import 'angular-ui-sortable';
import genericNotificationTemplate from "../../../codeMaintenance/genericNotificationTemplate/genericNotificationTemplate";

let ncNotificationTemplate = angular.module( 'app.ncnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    genericNotificationTemplate.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncnotificationtemplate', {
                "url":      '/ncnotificationtemplate',
                "template": '<ncnotificationtemplate></ncnotificationtemplate>'
            } );
    } )
    .directive( 'ncnotificationtemplate', ncNotificationTemplateComponent );
export default ncNotificationTemplate;