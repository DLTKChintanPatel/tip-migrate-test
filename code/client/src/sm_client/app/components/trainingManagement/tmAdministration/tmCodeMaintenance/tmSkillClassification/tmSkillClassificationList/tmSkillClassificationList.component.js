// LINT_TAG 475B57708DAA4F96C2F1256EF1464D5DD5EA6E21182FD53060CE3F4310986064
'use strict';
import template from './tmSkillClassificationList.html-modified.js';
import controller from './tmSkillClassificationList.controller';

let tmSkillClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationListComponent;

