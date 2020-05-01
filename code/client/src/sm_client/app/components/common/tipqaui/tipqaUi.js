'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tipqaUiComponent from './tipqaUi.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import 'angular-ui-sortable';
import attachmentBarModule from '../../attachmentBar/attachmentBar';
import documentBarModule from '../../documentBar/documentBar';

let tipqaUiModule = angular.module('tipqauicomponent', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipqaui', tipqaUiComponent);

export default tipqaUiModule;