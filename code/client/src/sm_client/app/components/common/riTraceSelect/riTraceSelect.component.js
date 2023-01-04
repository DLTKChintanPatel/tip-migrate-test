// LINT_TAG A4F6E2D95C37D5B9079DBB76BB13888299822C1B98EF01AD0CF5D2A9EAFDA45B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './riTraceSelect.html-modified.js';
import controller from './riTraceSelect.controller';

let riTraceSelectComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default riTraceSelectComponent;
