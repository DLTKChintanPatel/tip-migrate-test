// LINT_TAG 21BCCC0F3D6AF72FCB25D224B53CE3115AD6500463BEA5CCE41630B0FBA6A359
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './helpForm.html-modified.js';
import controller from './helpForm.controller';

let helpFormComponent = function() {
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

export default helpFormComponent;