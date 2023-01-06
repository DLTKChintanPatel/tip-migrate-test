// LINT_TAG EB8C64E25CF952C00C453E36ECCDD010F3E25ECD2AEBADC6B743264DA5AAC3C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import materialExpirationWarningMessagesComponent from './materialExpirationWarningMessages.component';

let materialExpirationWarningMessagesModule = angular.module('materialExpirationWarningMessages', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipmaterialexpirationwarningmessages', materialExpirationWarningMessagesComponent);

export default materialExpirationWarningMessagesModule;