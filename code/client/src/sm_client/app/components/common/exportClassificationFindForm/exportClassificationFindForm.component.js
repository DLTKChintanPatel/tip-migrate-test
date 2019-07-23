// LINT_TAG 63CDB7E85E4520819551582EADE5190699951AF9753F1ED16005D8A813369C8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './exportClassificationFindForm.html!text';
import controller from './exportClassificationFindForm.controller';

let exportClassificationFindFormComponent = function() {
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

export default exportClassificationFindFormComponent;
