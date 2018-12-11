'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmTaskCodeFindFormComponent from './dmTaskCodeFindForm.component';

let dmTaskCodeFindFormModule = angular.module('dmtaskcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmtaskcodefindform', dmTaskCodeFindFormComponent);

export default dmTaskCodeFindFormModule;'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmTaskCodeFindFormComponent from './dmTaskCodeFindForm.component';

let dmTaskCodeFindFormModule = angular.module('dmtaskcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tiptaskcodefindform', dmTaskCodeFindFormComponent);

export default dmTaskCodeFindFormModule;