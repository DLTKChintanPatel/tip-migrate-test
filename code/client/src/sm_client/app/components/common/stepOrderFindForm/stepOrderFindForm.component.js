// LINT_TAG 5C167C423C72E4156F5F70E727BACFC1064B7838A9B9E509CDBD71408E9D0820
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './stepOrderFindForm.html!text';
import controller from './stepOrderFindForm.controller';

let stepOrderFindFormComponent = function() {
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

export default stepOrderFindFormComponent;
