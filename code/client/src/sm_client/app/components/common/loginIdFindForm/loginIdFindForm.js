// LINT_TAG BF37495C19836154E6F4204A321F8989BB99CA4C73789E69205BBB635E968254
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import loginIdFindFormComponent from './loginIdFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let loginIdFindFormModule = angular.module('loginidfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tiploginidfindform', loginIdFindFormComponent);

export default loginIdFindFormModule;