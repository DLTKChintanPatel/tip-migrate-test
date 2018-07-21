'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmTemplateFindFormComponent from './dmTemplateFindForm.component';

let dmTemplateFindFormModule = angular.module('dmtemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmtemplatefindform', dmTemplateFindFormComponent);

export default dmTemplateFindFormModule;