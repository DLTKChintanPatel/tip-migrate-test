// LINT_TAG 50D115213BBEDAD92C24909BF2A38FDEA32F795ECC3BD235789107105395AF13
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCalibrationCopyWizardModalComponent from './specificCalibrationCopyWizardModal.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let specificCalibrationCopyWizardModal = angular.module( 'specificCalibrationCopyWizardModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    messageDialogBox.name
] )
    .directive('specificcalibrationcopywizardmodal', specificCalibrationCopyWizardModalComponent);

export default specificCalibrationCopyWizardModal;