// LINT_TAG 3AC5C7DD17676746EAD85D3679DAF9F8DA58BA5EE6F96108C36701A3EB8E5906
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './languageOptions.html-modified.js';
import controller from './languageOptions.controller';

let languageOptionsComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'elementId':           "@",
            'localizationService': "=",
            'isVisible':           "<",
            'lang':                "<",
            "className":           "@"
        },
        "bindToController": true
    };
};

export default languageOptionsComponent;
