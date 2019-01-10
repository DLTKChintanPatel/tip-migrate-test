// LINT_TAG E9E5907AD951C2719CD41B6C7782848E48E51459C94033A618BBBDDF1BC38479
'use strict';
import template from './standardTextList.html!text';
import controller from './standardTextList.controller';

let standardTextListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextListComponent;
