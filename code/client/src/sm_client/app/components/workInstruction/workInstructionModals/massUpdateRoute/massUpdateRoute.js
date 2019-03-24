// LINT_TAG BDE2E944E71F6ACE04A1E311A447B0E330C30AD234BE9419E20DA3C28CCD863F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../grid/grid';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import massUpdateRouteComponent from './massUpdateRoute.component';

let massUpdateRouteModule = angular.module('SfeWorkInstructionMassUpdateRoute', [
        'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', Grid.name, messageDialogBox.name
    ])
    .directive('sfeworkinstructionmassupdateroutecode', massUpdateRouteComponent);

export default massUpdateRouteModule;
