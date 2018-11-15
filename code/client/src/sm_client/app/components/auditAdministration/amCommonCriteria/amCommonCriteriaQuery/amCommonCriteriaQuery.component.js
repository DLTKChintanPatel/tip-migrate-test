// LINT_TAG C26B61A2F5655F4E08187758F6541AFDD0A95FF3245AFEC92024C73AF27482DF
'use strict';
import template from './amCommonCriteriaQuery.html!text';
import controller from './amCommonCriteriaQuery.controller';

let amCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaQueryComponent;
