// LINT_TAG BB1D7FCDEF6504A504A53926EDC08BC704CE49F99ABC03681C99AE829FC3C3DF
'use strict';
import template from './approvalGroupList.html!text';
import controller from './approvalGroupList.controller';

let approvalGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupListComponent;
