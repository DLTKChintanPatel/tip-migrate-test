// LINT_TAG EAB12C500568AE671A9AB8956C38A33D0D25BA948CCFDE90BA5AE5EE5FFD3134
'use strict';
import template from './amCommonCriteriaDetail.html!text';
import controller from './amCommonCriteriaDetail.controller';

let amCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaDetailComponent;
