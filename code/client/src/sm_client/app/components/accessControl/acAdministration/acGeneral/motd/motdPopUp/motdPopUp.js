// LINT_TAG 69D74A2C7FC2960A9ACE143D3DB23DA0723CB92232910778B933ED2930E310FB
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