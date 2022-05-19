// LINT_TAG E66B538C760A495D750C61B3F8F541639C37ECE644A22AD993C9FB949F51936A
'use strict';
import template from './rskProcessReportTypeIntroduction.html-modified.js';
import controller from './rskProcessReportTypeIntroduction.controller';

let rskProcessReportTypeIntroductionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskProcessReportTypeIntroductionComponent;