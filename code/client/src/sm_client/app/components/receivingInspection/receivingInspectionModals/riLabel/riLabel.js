// LINT_TAG 397AE5BE98CCA2D8F5ACD3FF426B389E85ADB7ACA79FA30BA44EE05FD9429A92
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riLabelComponent from './riLabel.component';
import riLabelService from './riLabel.svc';

let riLabel = angular.module('riLabel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .directive('rilabelmodal', riLabelComponent)
    .factory('riLabelService', riLabelService.factory);

export default riLabel;
