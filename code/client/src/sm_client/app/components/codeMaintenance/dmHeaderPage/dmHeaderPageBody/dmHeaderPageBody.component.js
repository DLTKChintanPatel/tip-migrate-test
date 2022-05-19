// LINT_TAG 9596E7B918B7FF3E3E828C3CB78A4AB8E8BF95D94AA52CF00CA14ECDB8C055DC
'use strict';
import template from './dmHeaderPageBody.html-modified.js';
import controller from './dmHeaderPageBody.controller';

let dmHeaderPageBodyComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default dmHeaderPageBodyComponent;
