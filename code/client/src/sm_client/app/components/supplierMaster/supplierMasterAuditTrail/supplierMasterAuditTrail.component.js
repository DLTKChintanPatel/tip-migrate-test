// LINT_TAG 603F5C3E33D0B09A560655EBF3592940C506F18B0B3FBF94F5AE9556238CE525
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './supplierMasterAuditTrail.html-modified.js';
import controller from './supplierMasterAuditTrail.controller';

let supplierMasterAuditTrailComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "instanceName": '='
        },
        "bindToController": true
    };
};

export default supplierMasterAuditTrailComponent;