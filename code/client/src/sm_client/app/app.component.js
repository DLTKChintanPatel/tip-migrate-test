// LINT_TAG 87CE0DAAC03A69A44E71B8E94EB7A4B7E03FAE78BB4CE79733E4A11E4F844A33
'use strict';

import template from './app.html-modified.js';
import 'bootstrap';
// import 'bootstrap/css/bootstrap.css!';
// import 'DevExpress/css/dx.common.css!';
// import './sass/app.scss';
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
