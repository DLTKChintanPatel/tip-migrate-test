// LINT_TAG 5C7AC34BB6873D02486FC2CA02BC56437F521900385E0E0DDEA31419063A14F9
'use strict';
import template from './tmSkillClassificationQuery.html!text';
import controller from './tmSkillClassificationQuery.controller';

let tmSkillClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationQueryComponent;
