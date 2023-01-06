// LINT_TAG 468AAFDBE32054C1E722F9920C7B620CB02E87314B9476EE168391F06A9DDC1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './materialExpirationWarningMessages.html-modified.js';
import controller from './materialExpirationWarningMessages.controller';

let materialExpirationWarningMessagesComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default materialExpirationWarningMessagesComponent;