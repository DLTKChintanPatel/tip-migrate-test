// LINT_TAG EF0C4E959FA07BE30E2014247B6CCD47B7C2D0186A26105407CA8716DCE96638
'use strict';
import template from './fmeProcessReportTypeIntroduction.html-modified.js';
import controller from './fmeProcessReportTypeIntroduction.controller';

let fmeProcessReportTypeIntroductionComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessReportTypeIntroductionComponent;