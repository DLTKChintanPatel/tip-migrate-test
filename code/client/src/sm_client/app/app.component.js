// LINT_TAG B94A209D667FD56541236CD04167EB0405AFBC8F5BD5EB0FEB7875FF21A85BAB
'use strict';

import template from './app.html!text';
import 'bootstrap';
// import 'bootstrap/css/bootstrap.css!';
// import 'DevExpress/css/dx.common.css!';
import './app.css!';
import controller from './app.controller';

let appComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default appComponent;
