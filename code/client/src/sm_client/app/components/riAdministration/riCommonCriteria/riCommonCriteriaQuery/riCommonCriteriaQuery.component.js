// LINT_TAG 8837E5CB8CBEE49E85AEA52F553B3478880FEF96E3CFE817E9EA05C2602A5C0
'use strict';
import template from './riCommonCriteriaQuery.html!text';
import controller from './riCommonCriteriaQuery.controller';

let riCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaQueryComponent;
