// LINT_TAG F1480D68A946DA5F2DD126D668116572BA53E7DDD767F91E5943C21644424C2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './uidForm.html!text';
import controller from './uidForm.controller';

let uidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default uidFormComponent;