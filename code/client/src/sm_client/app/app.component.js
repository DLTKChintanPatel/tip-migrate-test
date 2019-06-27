// LINT_TAG 4B668B4E54BB3A209073C8C12D5179868D7CF7BD8D9505D25C77F168D90FF852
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
