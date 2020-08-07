// LINT_TAG BD471F6B1FF8D7BD36E4E052FA193A3ADFAC3364B919CF31A34BBBD6A86FA24E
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
