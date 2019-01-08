// LINT_TAG 3F924C2FDF68241FF398E57FE4F7450D997C9E7194EB44BCED02F55A9FD86986
'use strict';
import template from './riCriteriaClassificationQuery.html!text';
import controller from './riCriteriaClassificationQuery.controller';

let riCriteriaClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationQueryComponent;