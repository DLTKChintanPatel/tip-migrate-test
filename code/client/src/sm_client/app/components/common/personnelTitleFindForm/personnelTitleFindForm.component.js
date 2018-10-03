// LINT_TAG CBDF5712657F9146C3ACD5511D9EFECBC6D2E6F11F43AF2DEB865C564DC2EF53
'use strict';
import template from './personnelTitleFindForm.html!text';
import controller from './personnelTitleFindForm.controller';

let personnelTitleFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default personnelTitleFindFormComponent;