// LINT_TAG 2AC4BAFCF1F80A59C7525BCC634EF3F6365184AFDD455145335D8CA22B04EE93
'use strict';
import template from './amCommonCriteriaList.html!text';
import controller from './amCommonCriteriaList.controller';

let amCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaListComponent;
