// LINT_TAG B7D424EDF9A338AF7B9838DB8325F132EAECD4E94A639B200248859DC11FD094
'use strict';
import template from './specificCalibrationCopyWizardModal.html-modified.js';
import controller from './specificCalibrationCopyWizardModal.controller';

let specificCalibrationCopyWizardModalComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default specificCalibrationCopyWizardModalComponent;
