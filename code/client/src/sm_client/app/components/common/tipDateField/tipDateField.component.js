// LINT_TAG E335658C675FB80EC9204D8942CA136911C4AB3419419ACB67729B9B00268E9A
'use strict';
import angular from 'angular';
import 'angular-sanitize';
import template from './tipDateField.html-modified.js';
import controller from './tipDateField.controller';

let tipDateFieldComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "elementId":             '@', // element-id: Id for the dxDateBox
            "inputId":               '@', // input-id:  Id for input element inside dateBox, common usage is to focus the input element
            "type":                  '@', // string: 'date' | 'datetime'; by default 'date'
            "min":                   '@', // minimum range; in format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
            "max":                   '@', // maximum range; in format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
            "dateOutOfRangeMessage": '@', // date-out-of-range-message: the message that will be shown if data out of min-max range; default: will use getDefaultDateOutOfRangeMessage() from getDefaultDateOutOfRangeMessage
            "showMessageInModal":    '<', // show-message-in-modal: boolean; will show out of range message in modal, common usage to prevent clicking other button
            "configuration":         '<', // to supply extra parameter, dx-date-box configuration
            "ngModel":               '=?', // ng-model: two way data binding for value, optional
            "onValueChanged":        '&ngChange', // ng-change: regular ng-change
            "onFocusOut":            '&ngBlur', // ng-blur: regular ng-blur
            "onFocusIn":             '&ngFocus', // ng-focus: regular ng-focus
            "ngClass":               '<ngClass', // ng-class: regular ng-class
            "readonly":              '<ngReadonly', // ng-readonly: regular ng-readonly
            "attrTitle":             '<ngAttrTitle', // ng-attr-title: hovering will show the title
            "className":             '@' // class-name: alternate for class attribute, common usage is 'form-control'
            // ng-click and ng-keyup will work by default
        },
        "bindToController": true
    };
};

export default tipDateFieldComponent;