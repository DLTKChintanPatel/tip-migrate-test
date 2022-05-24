// LINT_TAG F7D4D375B98F36BF2A7C40E34B3B8EE6A3396EACEED512CB7782E7B9C078ACBC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './alternatePartFindForm.html-modified.js';
import controller from './alternatePartFindForm.controller';

let alternatePartFindFormComponent = function() {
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

export default alternatePartFindFormComponent;
