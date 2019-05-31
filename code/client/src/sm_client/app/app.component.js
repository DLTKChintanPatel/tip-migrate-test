// LINT_TAG 7773C3AAE93BFCED7E50B0D1932F1C5E7C4FB2A7037D1F1985F0A09BC55ED49E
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
