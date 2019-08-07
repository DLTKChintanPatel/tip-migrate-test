// LINT_TAG A521E6DB7F350FCB2099D59B82552C738D3C72271FB9686A8119CA8B091D1152
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import genericNotificationTemplateComponent from './genericNotificationTemplate.component';
import genericNotificationTemplateService from './genericNotificationTemplate.svc';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let genericNotificationTemplate = angular.module('app.genericnotificationtemplate', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
])
    .directive('genericnotificationtemplate', genericNotificationTemplateComponent)
    .factory('genericNotificationTemplateService', genericNotificationTemplateService.factory);
export default genericNotificationTemplate;
