// LINT_TAG A2DB804EC230C87F7F8E6C608A6E3F0A0F8A4AE97AAD35DEF18A74747F2D9BE6
'use strict';
import template from './tmSkillClassificationList.html!text';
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

