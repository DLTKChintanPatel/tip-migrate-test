// LINT_TAG 19F141171E6B4EA212112162B8A28BB40121148AADAC612D3E88057776B70598
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../grid/grid';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import massUpdateWorkOrderComponent from './massUpdateWorkOrder.component';

let massUpdateWorkOrderModule = angular.module('SfeWorkInstructionMassUpdateWorkOrder', [
        'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', Grid.name, messageDialogBox.name
    ])
    .directive('sfeworkinstructionmassupdateworkorder', massUpdateWorkOrderComponent);

export default massUpdateWorkOrderModule;
