// LINT_TAG 8C911BA46AE238B6C3AED67ED2837812318A5780CAC039FCA7CEFD9BC7CE0CF0
'use strict';
import template from './securityGroupList.html!text';
import controller from './securityGroupList.controller';

let securityGroupListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default securityGroupListComponent;