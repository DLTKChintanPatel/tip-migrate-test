// LINT_TAG 642A4360828C22AFFA6D678D90879ED37C3A1F80F8333F30CD21EBDDA43BB925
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
