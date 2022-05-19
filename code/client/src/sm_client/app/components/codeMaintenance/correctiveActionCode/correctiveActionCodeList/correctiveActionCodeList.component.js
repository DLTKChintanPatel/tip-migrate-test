// LINT_TAG C0B33C28EA5CCB2F98356A63DC09DC6A57CA934A7073E3A5758A088A8FF92FC
'use strict';
import template from './correctiveActionCodeList.html-modified.js';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;
