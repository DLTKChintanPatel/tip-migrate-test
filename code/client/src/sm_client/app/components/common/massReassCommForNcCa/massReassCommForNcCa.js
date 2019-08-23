'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import massReassCommForNcCaComponent from './massReassCommForNcCa.component';
import reassigneeFindForm from '../reassigneeFindForm/reassigneeFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let massReassCommForNcCaModule = angular.module('massreasscommforncca', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'reassigneefindform', messageDialogBox.name
])
    .directive('tipmassreasscommforncca', massReassCommForNcCaComponent);

export default massReassCommForNcCaModule;