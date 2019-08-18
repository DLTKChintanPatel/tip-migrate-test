// LINT_TAG 91E31C786D0B24761703715D335E469FC51F359421D2DCAE1FD5ECD089207DF8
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
