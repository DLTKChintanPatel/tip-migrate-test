// LINT_TAG FFC77B5BFFB3226603DC94FA38B7C00B2C520D2C40695B9A13980F4B26A4B356
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import criteriaClassCodeFindFormComponent from './criteriaClassCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let criteriaClassCodeFindFormModule = angular.module('criteriaclasscodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipcriteriaclasscodefindform', criteriaClassCodeFindFormComponent);

export default criteriaClassCodeFindFormModule;
