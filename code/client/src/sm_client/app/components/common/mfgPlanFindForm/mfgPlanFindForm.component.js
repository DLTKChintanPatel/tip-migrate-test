// LINT_TAG 6C444C45956FBDAB035D62430BDA3E5DD004C7F7B796F127879B585A5D09C90C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './mfgPlanFindForm.html!text';
import controller from './mfgPlanFindForm.controller';

let mfgPlanFindFormComponent = function() {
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

export default mfgPlanFindFormComponent;
