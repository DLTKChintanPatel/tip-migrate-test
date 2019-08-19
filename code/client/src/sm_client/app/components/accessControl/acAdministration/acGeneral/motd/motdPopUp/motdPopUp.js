// LINT_TAG A18D4EADA7CB687FB53DC9DEA7FB749B4E926CD6F92613EF1C49B1175653E597
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import messageDialogBox from '../../../../../messageDialogBox/messageDialogBox';
import motdPopUpComponent from './motdPopUp.component';

let motdPopUpModule = angular.module('motdpopup', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform', messageDialogBox.name
])
    .directive('themotdpopup', motdPopUpComponent);

export default motdPopUpModule;