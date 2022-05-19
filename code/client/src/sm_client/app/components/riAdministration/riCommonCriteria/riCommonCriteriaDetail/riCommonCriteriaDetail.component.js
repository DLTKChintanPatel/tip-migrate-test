// LINT_TAG 4D85206574A1F78ED9AEC7EB8E22CA45500CEFFAB502B6AE72B052F104C19FD9
'use strict';
import template from './riCommonCriteriaDetail.html-modified.js';
import controller from './riCommonCriteriaDetail.controller';

let riCommonCriteriaDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaDetailsComponent;
