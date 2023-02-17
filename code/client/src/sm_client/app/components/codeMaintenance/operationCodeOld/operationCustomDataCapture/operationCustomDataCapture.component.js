'use strict';

import template from './operationCustomDataCapture.html-modified.js';
import controller from './operationCustomDataCapture.controller';

let operationCustomDataCaptureComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default operationCustomDataCaptureComponent;
