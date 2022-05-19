// LINT_TAG B7A81BAF98400647813F30B8EE56002E278F366F9F879A26E6A677F159EC6464
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './downloadFile.html-modified.js';
import controller from './downloadFile.controller';

let downloadFileComponent = function() {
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

export default downloadFileComponent;