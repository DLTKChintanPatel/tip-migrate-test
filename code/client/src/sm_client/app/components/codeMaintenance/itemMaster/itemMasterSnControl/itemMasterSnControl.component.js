// LINT_TAG 5E3C54676B5DD7D1416549A08D469493932C5772B89D9462B14F052CD87FF8C8
'use strict';
import template from './itemMasterSnControl.html!text';
import controller from './itemMasterSnControl.controller';

let itemMasterSnControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterSnControlComponent;
