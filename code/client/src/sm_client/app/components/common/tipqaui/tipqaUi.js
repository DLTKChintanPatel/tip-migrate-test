'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tipqaUiComponent from './tipqaUi.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import attachmentBarModule from '../../attachmentBar/attachmentBar';

let tipqaUiModule = angular.module('tipqauicomponent', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar'
])
.directive('tipqaui', tipqaUiComponent);

export default tipqaUiModule;