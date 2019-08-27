// LINT_TAG 7E8B35319712BD7D244468FE34A1CEC771F0BAB8F818C30BAAF71C54C755DCF6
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