// LINT_TAG 1A7AB639FBD63510EA705A84DDBC8FD235EAEE31121085B5F92F4B47E1CDB3DC
'use strict';
import template from './fmeProcessReportTypeGeneral.html-modified.js';
import controller from './fmeProcessReportTypeGeneral.controller';

let fmeProcessReportTypeGeneralComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeProcessReportTypeGeneralComponent;