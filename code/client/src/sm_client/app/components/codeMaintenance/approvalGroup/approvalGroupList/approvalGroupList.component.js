// LINT_TAG 1E303632714BF643C1D7C6D3B6BC2D083FB8CC4B115C0242BC8043C7478DE8E7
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
