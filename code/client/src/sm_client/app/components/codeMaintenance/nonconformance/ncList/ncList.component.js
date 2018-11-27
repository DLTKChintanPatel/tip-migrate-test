// LINT_TAG D37EDF25C4A8E2554413E9AD16060EA2EC9909FBF932891DC977D76DDE3E157
'use strict';
import template from './ncList.html!text';
import controller from './ncList.controller';

let ncListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncListComponent;
