// LINT_TAG CA7C78C2AFF19F98B94355AA0A5BA63AE3C391B8303B468E201859D2B50B81A9
'use strict';
import template from './dmCategoryList.html!text';
import controller from './dmCategoryList.controller';

let dmCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryListComponent;
