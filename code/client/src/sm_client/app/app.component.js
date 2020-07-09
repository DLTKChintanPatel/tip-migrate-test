// LINT_TAG E2024AA6A29ACB572F4FC3D4701F4A3CA721F1B7E755D718050AE440DF1F70FD
'use strict';

import template from './app.html!text';
import 'bootstrap';
// import 'bootstrap/css/bootstrap.css!';
// import 'DevExpress/css/dx.common.css!';
// import './app.css!'; $(document.head).append('<link rel="stylesheet" href="./app/app.css">');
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
