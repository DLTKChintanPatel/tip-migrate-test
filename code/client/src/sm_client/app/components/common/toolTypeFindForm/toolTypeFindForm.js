// LINT_TAG CCCD15E4200FDCDC1B69BFE1B34047F643F9DBAD83F73DFA4E5F996C7C5A6F4C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import toolTypeFindFormComponent from './toolTypeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let toolTypeFindFormModule = angular.module('tooltypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tiptooltypefindform', toolTypeFindFormComponent);

export default toolTypeFindFormModule;