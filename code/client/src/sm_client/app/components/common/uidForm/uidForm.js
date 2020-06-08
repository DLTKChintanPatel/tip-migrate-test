// LINT_TAG 226A03CCAE69147C216BA4422B3E4B81E611D614EA6C689EA77320BE053524A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import uidFormComponent from './uidForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let uidFormModule = angular.module('assettypestockroomselect', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipassettypestockroomselect', uidFormComponent);

export default uidFormModule;