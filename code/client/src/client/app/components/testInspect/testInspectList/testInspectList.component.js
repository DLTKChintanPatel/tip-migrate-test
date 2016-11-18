'use strict';
import template from './testInspectList.html!text';
import controller from './testInspectList.controller';
import './testInspectList.css!';

let testInspectListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};
export default testInspectListComponent;
