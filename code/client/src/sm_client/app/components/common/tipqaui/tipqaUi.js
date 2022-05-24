// LINT_TAG 43199A1AA5C19260965D48D105B89B5B1BD6DF9541660D4660417415AF9403A5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tipqaUiComponent from './tipqaUi.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import attachmentBarModule from '../../attachmentBar/attachmentBar';
import documentBarModule from '../../documentBar/documentBar';
import tipqaUiLabel from "../tipqaUiLabel/tipqaUiLabel";

let tipqaUiModule = angular.module('tipqauicomponent', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    tipqaUiLabel.name
])
    .directive('tipqaui', tipqaUiComponent);

export default tipqaUiModule;