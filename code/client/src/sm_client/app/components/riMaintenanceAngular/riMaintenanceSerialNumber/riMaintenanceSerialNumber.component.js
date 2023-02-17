// LINT_TAG 46A6FACB0E0FE5B93C1ED015F26384CBD58A5FA17A6D47CA9D69DAB76929DBB5
'use strict';
import template from './riMaintenanceSerialNumber.html-modified.js';
import controller from './riMaintenanceSerialNumber.controller';

let riMaintenanceSerialNumberComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "parentscope":          '=',
            "saveevent":            '@',
            "confirmModalYesEvent": '@',
            "confirmModalNoEvent":  '@',
            "warningModalOkEvent":  '@'
        },
        "bindToController": true
    };
};

export default riMaintenanceSerialNumberComponent;
