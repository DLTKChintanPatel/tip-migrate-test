// LINT_TAG EAF5B9627DDE018844CC8CF28B03F6AE7E950C3CAF0D527283B53D2C1435CB6D
'use strict';
import template from './securityGroupList.html!text';
import controller from './securityGroupList.controller';

let securityGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default securityGroupListComponent;
