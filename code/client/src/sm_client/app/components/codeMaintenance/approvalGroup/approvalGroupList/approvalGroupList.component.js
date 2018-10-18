// LINT_TAG 7E6A39D14649B4B0C5B88B65E09D4CAF91CCA514246E442BCD565E4053D0F4ED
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
