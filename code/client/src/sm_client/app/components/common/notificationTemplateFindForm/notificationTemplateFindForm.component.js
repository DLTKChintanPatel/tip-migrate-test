// LINT_TAG 968CD0FA4E6EC22F42166664DF5408830D8989CF1C823624A4D033F91C4DD297
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './notificationTemplateFindForm.html-modified.js';
import controller from './notificationTemplateFindForm.controller';

let notificationTemplateFindFormComponent = function() {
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

export default notificationTemplateFindFormComponent;
