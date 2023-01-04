// LINT_TAG EDE6EF74BFB10FBFD4842EBC062C9EE40854FB4EBDB07E69B77465D5D7CACD91
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './infoDrilldownForm.html-modified.js';
import controller from './infoDrilldownForm.controller';

let infoDrilldownFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',
            "id":        '='
        },
        "bindToController": true
    };
};

export default infoDrilldownFormComponent;