// LINT_TAG 526EB255B8F6C29323F255E8B34E74F1653D6C2000DA57D5A828691776DD9896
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
