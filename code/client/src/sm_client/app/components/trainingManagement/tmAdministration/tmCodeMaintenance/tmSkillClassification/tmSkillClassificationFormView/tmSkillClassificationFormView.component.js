// LINT_TAG 1D0CA830D384EA880DC362727EEDB8A4B0DBAF521891939F2BAFF837A268F267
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
