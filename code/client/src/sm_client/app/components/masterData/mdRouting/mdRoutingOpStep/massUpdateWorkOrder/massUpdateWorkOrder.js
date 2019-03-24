// LINT_TAG 355E88F5C3DEDDAC99CF3174450BE08816E569EE2FC05B1311E8B21295016E51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../../grid/grid';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import massUpdateWorkOrderComponent from './massUpdateWorkOrder.component';

let massUpdateWorkOrderModule = angular.module('SfeRoutingMassUpdateWorkOrder', [
        'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', Grid.name, messageDialogBox.name
    ])
    .directive('sferoutingmassupdateworkorder', massUpdateWorkOrderComponent);

export default massUpdateWorkOrderModule;
