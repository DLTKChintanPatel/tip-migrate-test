// LINT_TAG F25AE27CAFDC6A0B747CBAE7AF20F4501E596248BD939C112A0A8BB4FDA11311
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
