// LINT_TAG 30BBF2EA770AC6A162DF118F91508ABD90C381F4412FB93AED6ADF207AA1EC8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetTypeStockRoomSelect.html-modified.js';
import controller from './assetTypeStockRoomSelect.controller';

let assetTypeStockRoomSelectComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default assetTypeStockRoomSelectComponent;