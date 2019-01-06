// LINT_TAG C0755BB51A4113F85EFAB1CBA0769F4CFEDAA93308843274912432A75F085955
'use strict';
import template from './tmSkillClassificationFormView.html!text';
import controller from './tmSkillClassificationFormView.controller';

let tmSkillClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationFormViewComponent;
