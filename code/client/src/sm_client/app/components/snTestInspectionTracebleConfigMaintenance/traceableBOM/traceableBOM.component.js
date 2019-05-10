// LINT_TAG 9D30D7E983415BC73A923DC8032D039E2034561923379CDB767ADC101E5FA5F9
'use strict';
import template from './traceableBOM.html!text';
import controller from './traceableBOMState.controller';

let TraceableBOMComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default TraceableBOMComponent;
