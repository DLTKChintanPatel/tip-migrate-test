'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ganttComponent from './gantt.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let ganttModule = angular.module('tipgantt', [
    'ui.router', 'ui.bootstrap', 'app.common'
])
    .directive('tipgantt', ganttComponent);

export default ganttModule;